import { mpesaMode, stkPush } from "@/lib/server/mpesa";
import { supabaseAdapter as db, supabaseConfigured } from "@/lib/server/supabaseAdapter";
import * as core from "@/lib/core";
import { normalizeKePhone } from "@/lib/phone";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });
  const mode = mpesaMode();
  if (mode === "demo") return res.status(400).json({ error: "M-Pesa keys are not set, so payments run in demo mode." });
  try {
    let phone, amount, reference;
    const { registrationId } = req.body || {};
    if (supabaseConfigured()) {
      // Server mode: amount and phone come from the database, not the browser.
      const reg = await core.getRegistration(db, registrationId);
      if (!reg) return res.status(404).json({ error: "Booking not found." });
      if (reg.status !== "pending_payment") return res.status(400).json({ error: "This booking is already paid." });
      phone = reg.phone;
      amount = reg.amount;
      reference = "PLAYKE" + reg.id.slice(0, 6).toUpperCase();
    } else {
      if (mode === "live") return res.status(400).json({ error: "Live payments need the Supabase database set up." });
      phone = normalizeKePhone(req.body.phone);
      amount = Number(req.body.amount);
      reference = String(req.body.reference || "PLAYKE");
      if (!phone || !(amount > 0)) return res.status(400).json({ error: "Phone or amount is missing." });
    }
    const out = await stkPush({ phone, amount, reference, description: "Play KE entry" });
    if (supabaseConfigured()) await core.setCheckout(db, registrationId, out.checkoutRequestId);
    return res.json({ ...out, mode });
  } catch (e) {
    return res.status(502).json({ error: e.message });
  }
}
