// Server mode data API. Used only when Supabase is configured.
import * as core from "@/lib/core";
import { supabaseAdapter as db, supabaseConfigured } from "@/lib/server/supabaseAdapter";
import { isAdmin } from "@/lib/server/admin";
import { mpesaMode, stkQuery } from "@/lib/server/mpesa";

const ADMIN = {
  checkAdmin: async () => ({ ok: true }),
  adminGetTournament: (p) => core.getTournament(db, p.id, { admin: true }),
  saveTournament: (p) => core.saveTournament(db, p),
  setRegistrationStatus: async (p) => (await core.setRegistrationStatus(db, p.id, p.status), { ok: true }),
  generateBracket: (p) => core.generateBracket(db, p.id),
  reportResult: async (p) => (await core.reportResult(db, p.matchId, p.winnerId, p.scoreA, p.scoreB), { ok: true }),
  listOutbox: () => core.listOutbox(db),
  listMessages: () => core.listMessages(db),
  savePost: (p) => core.savePost(db, p),
  deletePost: async (p) => (await core.deletePost(db, p.id), { ok: true }),
};

const PUBLIC = {
  listTournaments: () => core.listTournaments(db),
  getTournament: (p) => core.getTournament(db, p.id),
  register: async (p) => core.publicRegistration(await core.register(db, p)),
  getRegistration: async (p) => core.publicRegistration(await core.getRegistration(db, p.id)),
  getDashboard: (p) => core.getDashboard(db, p.id),
  leaderboard: () => core.leaderboard(db),
  listPosts: () => core.listPosts(db),
  sendContact: (p) => core.sendContact(db, p),
  // Never trust the browser: check with Safaricom before marking a booking paid.
  confirmPayment: async (p) => {
    const reg = await core.getRegistration(db, p.id);
    if (!reg) throw new Error("Booking not found.");
    if (reg.status !== "pending_payment") return core.publicRegistration(reg);
    if (mpesaMode() === "demo") {
      if (!p.demo) throw new Error("Demo payment expected.");
      return core.publicRegistration(await core.markPaid(db, reg.id, { receipt: "DEMO" + Date.now().toString(36).toUpperCase() }));
    }
    if (!reg.checkout_request_id) return core.publicRegistration(reg);
    const q = await stkQuery(reg.checkout_request_id);
    if (q.state === "paid") return core.publicRegistration(await core.markPaid(db, reg.id, {}));
    return { ...core.publicRegistration(reg), payment_state: q.state, message: q.message };
  },
};

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });
  if (!supabaseConfigured()) return res.status(400).json({ error: "Server data mode is not set up." });
  const { action, ...p } = req.body || {};
  try {
    if (ADMIN[action]) {
      if (!isAdmin(req)) return res.status(401).json({ error: "Wrong admin password." });
      return res.json(await ADMIN[action](p));
    }
    if (PUBLIC[action]) return res.json(await PUBLIC[action](p));
    return res.status(400).json({ error: "Unknown action." });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}
