// Booking engine logic. Works against any "adapter" with:
//   list(table) -> rows, insert(table, row), update(table, id, patch), removeWhere(table, field, value)
// The demo adapter keeps data in the browser; the server adapter talks to Supabase.
//
// Booking flow (from the Play KE roadmap):
//   pending_payment -> (M-Pesa paid) -> pending_approval -> (organiser) -> approved | rejected
import { buildBracket, setWinner } from "./bracket";
import { normalizeKePhone } from "./phone";

export function makeId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return "id-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

export const GAMES = {
  pubg: { name: "PUBG Mobile", image: "/images/pubg_mobile.png" },
  freefire: { name: "Free Fire", image: "/images/freefire.png" },
  codm: { name: "Call of Duty Mobile", image: "/images/callofduty.png" },
  bloodstrike: { name: "Blood Strike", image: "/images/bloodstrike.png" },
};

export const STATUS_LABEL = {
  pending_payment: "Awaiting payment",
  pending_approval: "Pending approval",
  approved: "Approved",
  rejected: "Not approved",
  cancelled: "Cancelled",
};

// A slot is taken once a team has paid (waiting for approval) or been approved.
const TAKES_SLOT = new Set(["pending_approval", "approved"]);

function counts(regs, tournamentId) {
  const mine = regs.filter((r) => r.tournament_id === tournamentId);
  return {
    approved_count: mine.filter((r) => r.status === "approved").length,
    taken_count: mine.filter((r) => TAKES_SLOT.has(r.status)).length,
  };
}

// Fields nobody but approved players and the organiser may see.
function publicTournament(t) {
  const { room_id, room_password, ...rest } = t;
  return rest;
}

export async function listTournaments(db) {
  const [ts, regs] = await Promise.all([db.list("tournaments"), db.list("registrations")]);
  return ts
    .map((t) => ({ ...publicTournament(t), ...counts(regs, t.id) }))
    .sort((a, b) => String(a.starts_at).localeCompare(String(b.starts_at)));
}

// Public view of one tournament: only approved teams, no phone numbers, no room details.
export async function getTournament(db, id, { admin = false } = {}) {
  const [ts, regs, matches] = await Promise.all([db.list("tournaments"), db.list("registrations"), db.list("matches")]);
  const t = ts.find((x) => x.id === id);
  if (!t) return null;
  const teams = regs
    .filter((r) => r.tournament_id === id && (admin || r.status === "approved"))
    .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)))
    .map((r) => (admin ? r : { id: r.id, team_name: r.team_name, status: r.status }));
  return {
    tournament: { ...(admin ? t : publicTournament(t)), ...counts(regs, id) },
    teams,
    matches: matches.filter((m) => m.tournament_id === id).sort((a, b) => a.round - b.round || a.slot - b.slot),
  };
}

// The players-only view. The booking id works like a ticket: only its holder has it.
export async function getDashboard(db, regId) {
  const reg = await getRegistration(db, regId);
  if (!reg) return null;
  const view = await getTournament(db, reg.tournament_id);
  const approved = reg.status === "approved";
  const ts = await db.list("tournaments");
  const t = ts.find((x) => x.id === reg.tournament_id);
  const outbox = (await db.list("outbox")).filter((m) => m.registration_id === regId);
  return {
    registration: publicRegistration(reg),
    ...view,
    room: approved ? { room_id: t.room_id || "", room_password: t.room_password || "" } : null,
    messages: outbox,
  };
}

export function publicRegistration(r) {
  return (
    r && {
      id: r.id,
      tournament_id: r.tournament_id,
      team_name: r.team_name,
      player_name: r.player_name,
      game_uid: r.game_uid,
      status: r.status,
      amount: r.amount,
      payment_method: r.payment_method,
      mpesa_receipt: r.mpesa_receipt,
      created_at: r.created_at,
    }
  );
}

export async function register(db, input) {
  const playerName = String(input.playerName || "").trim().slice(0, 60);
  const teamName = String(input.teamName || "").trim().slice(0, 40) || playerName;
  const gameUid = String(input.gameUid || "").trim().slice(0, 40);
  const email = String(input.email || "").trim().slice(0, 120);
  const phone = normalizeKePhone(input.phone);
  if (!playerName) throw new Error("Please enter your name.");
  if (!gameUid) throw new Error("Please enter your game UID.");
  if (!phone) throw new Error("Please enter a Safaricom number like 0712 345 678.");

  const [ts, regs] = await Promise.all([db.list("tournaments"), db.list("registrations")]);
  const t = ts.find((x) => x.id === input.tournamentId);
  if (!t) throw new Error("That tournament doesn't exist.");
  if (t.status !== "open") throw new Error("Registration for this tournament is closed.");
  if (counts(regs, t.id).taken_count >= t.slots) throw new Error("This tournament is full.");
  const same = regs.find(
    (r) => r.tournament_id === t.id && r.status !== "cancelled" && r.status !== "rejected" && r.team_name.toLowerCase() === teamName.toLowerCase()
  );
  if (same && same.status !== "pending_payment") throw new Error("A team with that name is already booked.");
  const fields = { player_name: playerName, team_name: teamName, phone, game_uid: gameUid, email };
  if (same) {
    // Same team trying again before paying: reuse the booking.
    await db.update("registrations", same.id, fields);
    return { ...same, ...fields, amount: t.entry_fee };
  }
  const row = {
    id: makeId(),
    tournament_id: t.id,
    ...fields,
    status: "pending_payment",
    amount: t.entry_fee,
    payment_method: null,
    checkout_request_id: null,
    mpesa_receipt: null,
    created_at: new Date().toISOString(),
    paid_at: null,
  };
  await db.insert("registrations", row);
  return row;
}

export async function getRegistration(db, id) {
  const regs = await db.list("registrations");
  return regs.find((r) => r.id === id) || null;
}

export async function setCheckout(db, regId, checkoutRequestId) {
  await db.update("registrations", regId, { checkout_request_id: checkoutRequestId });
}

export async function markPaid(db, regId, { receipt = null, method = "mpesa" } = {}) {
  const reg = await getRegistration(db, regId);
  if (!reg) throw new Error("Booking not found.");
  if (reg.status !== "pending_payment") return reg;
  const patch = { status: "pending_approval", mpesa_receipt: receipt, payment_method: method, paid_at: new Date().toISOString() };
  await db.update("registrations", regId, patch);
  return { ...reg, ...patch };
}

export async function markPaidByCheckout(db, checkoutRequestId, receipt) {
  const regs = await db.list("registrations");
  const reg = regs.find((r) => r.checkout_request_id === checkoutRequestId);
  if (!reg) return null;
  return markPaid(db, reg.id, { receipt });
}

// ----- Admin -----

export async function saveTournament(db, input) {
  const clean = {
    title: String(input.title || "").trim().slice(0, 80),
    game: GAMES[input.game] ? input.game : "pubg",
    format: String(input.format || "Squads").slice(0, 40),
    starts_at: input.starts_at,
    entry_fee: Math.max(1, Math.round(Number(input.entry_fee) || 0)),
    slots: [4, 8, 16, 32].includes(Number(input.slots)) ? Number(input.slots) : 8,
    prize_pool: Math.max(0, Math.round(Number(input.prize_pool) || 0)),
    prize_breakdown: String(input.prize_breakdown || "").slice(0, 400),
    schedule: String(input.schedule || "").slice(0, 800),
    description: String(input.description || "").slice(0, 600),
    room_id: String(input.room_id || "").slice(0, 40),
    room_password: String(input.room_password || "").slice(0, 40),
    status: ["open", "closed", "in_progress", "finished"].includes(input.status) ? input.status : "open",
  };
  if (!clean.title) throw new Error("Give the tournament a name.");
  if (!clean.starts_at) throw new Error("Pick a start date and time.");
  if (input.id) {
    await db.update("tournaments", input.id, clean);
    return { id: input.id, ...clean };
  }
  const row = { id: makeId(), ...clean, created_at: new Date().toISOString() };
  await db.insert("tournaments", row);
  return row;
}

function noticeText(t, reg, status) {
  if (status === "approved")
    return `Play KE: ${reg.team_name} is confirmed for ${t.title}. The room ID and password appear on your tournament dashboard before the first match.`;
  if (status === "rejected")
    return `Play KE: we couldn't approve ${reg.team_name} for ${t.title}. Contact the organisers about your entry fee.`;
  return "";
}

// Approve or reject a booking, and queue the email + SMS the roadmap asks for.
// Nothing is sent from here: messages wait in the "outbox" table for a sending service.
export async function setRegistrationStatus(db, regId, status) {
  if (!["approved", "rejected", "pending_approval", "pending_payment", "cancelled"].includes(status)) throw new Error("Unknown status.");
  const reg = await getRegistration(db, regId);
  if (!reg) throw new Error("Booking not found.");
  const [ts, regs] = await Promise.all([db.list("tournaments"), db.list("registrations")]);
  const t = ts.find((x) => x.id === reg.tournament_id);
  if (status === "approved" && reg.status !== "approved" && counts(regs, t.id).approved_count >= t.slots)
    throw new Error("All slots are already approved.");
  const patch = { status };
  if (status === "pending_approval" && !reg.paid_at) {
    patch.paid_at = new Date().toISOString();
    patch.payment_method = "cash";
  }
  await db.update("registrations", regId, patch);
  const text = noticeText(t, reg, status);
  if (text) {
    const at = new Date().toISOString();
    await db.insert("outbox", { id: makeId(), registration_id: reg.id, channel: "sms", to: reg.phone, body: text, created_at: at, sent: false });
    if (reg.email)
      await db.insert("outbox", { id: makeId(), registration_id: reg.id, channel: "email", to: reg.email, body: text, created_at: at, sent: false });
  }
}

export async function listOutbox(db) {
  return (await db.list("outbox")).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
}

export async function generateBracket(db, tournamentId) {
  const regs = await db.list("registrations");
  const ok = regs.filter((r) => r.tournament_id === tournamentId && r.status === "approved").map((r) => r.id);
  if (ok.length < 2) throw new Error("At least two approved teams are needed to make a bracket.");
  await db.removeWhere("matches", "tournament_id", tournamentId);
  const matches = buildBracket(tournamentId, ok, makeId);
  for (const m of matches) await db.insert("matches", m);
  await db.update("tournaments", tournamentId, { status: "in_progress" });
  return matches;
}

export async function reportResult(db, matchId, winnerId, scoreA, scoreB) {
  const all = await db.list("matches");
  const match = all.find((m) => m.id === matchId);
  if (!match) throw new Error("Match not found.");
  if (winnerId !== match.team_a && winnerId !== match.team_b) throw new Error("The winner must be one of the two teams.");
  const list = all.filter((m) => m.tournament_id === match.tournament_id);
  const changed = setWinner(list, match, winnerId, {
    score_a: scoreA === "" || scoreA == null ? null : Number(scoreA),
    score_b: scoreB === "" || scoreB == null ? null : Number(scoreB),
  });
  for (const m of changed) {
    const { id, ...patch } = m;
    await db.update("matches", id, patch);
  }
  const maxRound = Math.max(...list.map((m) => m.round));
  const final = list.find((m) => m.round === maxRound);
  await db.update("tournaments", match.tournament_id, { status: final && final.winner ? "finished" : "in_progress" });
}

// ----- Leaderboard -----

export async function leaderboard(db) {
  const [regs, matches, ts] = await Promise.all([db.list("registrations"), db.list("matches"), db.list("tournaments")]);
  const byId = Object.fromEntries(regs.map((r) => [r.id, r]));
  const rows = {};
  const row = (reg) => {
    const key = reg.team_name.trim().toLowerCase();
    rows[key] ||= { team: reg.team_name, played: new Set(), wins: 0, losses: 0, titles: 0, games: new Set() };
    return rows[key];
  };
  for (const m of matches) {
    if (!m.winner || !m.team_a || !m.team_b) continue;
    const t = ts.find((x) => x.id === m.tournament_id);
    for (const side of [m.team_a, m.team_b]) {
      const reg = byId[side];
      if (!reg) continue;
      const r = row(reg);
      r.played.add(m.tournament_id);
      if (t) r.games.add(t.game);
      if (side === m.winner) r.wins++;
      else r.losses++;
    }
    const maxRound = Math.max(...matches.filter((x) => x.tournament_id === m.tournament_id).map((x) => x.round));
    if (m.round === maxRound && byId[m.winner]) row(byId[m.winner]).titles++;
  }
  return Object.values(rows)
    .map((r) => ({ team: r.team, tournaments: r.played.size, wins: r.wins, losses: r.losses, titles: r.titles, games: [...r.games] }))
    .sort((a, b) => b.titles - a.titles || b.wins - a.wins || a.losses - b.losses || a.team.localeCompare(b.team));
}

// ----- News and blogs -----

export async function listPosts(db) {
  return (await db.list("posts")).sort((a, b) => String(b.published_at).localeCompare(String(a.published_at)));
}

export async function savePost(db, input) {
  const clean = {
    title: String(input.title || "").trim().slice(0, 120),
    category: input.category === "blog" ? "blog" : "news",
    excerpt: String(input.excerpt || "").slice(0, 300),
    body: String(input.body || "").slice(0, 20000),
    game: GAMES[input.game] ? input.game : "",
  };
  if (!clean.title || !clean.body) throw new Error("A post needs a title and some text.");
  if (input.id) {
    await db.update("posts", input.id, clean);
    return { id: input.id, ...clean };
  }
  const row = { id: makeId(), ...clean, published_at: new Date().toISOString() };
  await db.insert("posts", row);
  return row;
}

export async function deletePost(db, id) {
  await db.removeWhere("posts", "id", id);
}

// ----- Contact -----

export async function sendContact(db, input) {
  const row = {
    id: makeId(),
    name: String(input.name || "").trim().slice(0, 80),
    email: String(input.email || "").trim().slice(0, 120),
    phone: String(input.phone || "").trim().slice(0, 20),
    message: String(input.message || "").trim().slice(0, 2000),
    created_at: new Date().toISOString(),
  };
  if (!row.name || !row.message || (!row.email && !row.phone)) throw new Error("Please add your name, a way to reach you and a message.");
  await db.insert("messages", row);
  return { ok: true };
}

export async function listMessages(db) {
  return (await db.list("messages")).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
}
