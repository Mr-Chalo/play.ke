// What the pages call. Picks demo (this browser) or server (Supabase) mode at runtime.
import * as core from "./core";
import { localAdapter, resetDemoData } from "./localAdapter";

let configPromise = null;

export function getConfig() {
  if (!configPromise) {
    configPromise = fetch("/api/config/")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .catch(() => ({ payments: "demo", data: "demo" }));
  }
  return configPromise;
}

const ADMIN_KEY = "playke-admin-pass";
export const DEMO_ADMIN_PASSWORD = "admin";

function adminPass() {
  if (typeof window === "undefined") return "";
  return window.sessionStorage.getItem(ADMIN_KEY) || "";
}

async function server(action, payload = {}, admin = false) {
  const res = await fetch("/api/store/", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(admin ? { "x-admin-password": adminPass() } : {}) },
    body: JSON.stringify({ action, ...payload }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Something went wrong.");
  return json;
}

async function isServer() {
  return (await getConfig()).data === "supabase";
}

// Calls core in demo mode, or the server route in database mode.
async function call(action, payload, local) {
  return (await isServer()) ? server(action, payload) : local();
}

export const listTournaments = () => call("listTournaments", {}, () => core.listTournaments(localAdapter));
export const getTournament = (id) => call("getTournament", { id }, () => core.getTournament(localAdapter, id));
export const register = (input) => call("register", input, () => core.register(localAdapter, input));
export const getRegistration = (id) =>
  call("getRegistration", { id }, async () => core.publicRegistration(await core.getRegistration(localAdapter, id)));
export const getDashboard = (id) => call("getDashboard", { id }, () => core.getDashboard(localAdapter, id));
export const leaderboard = () => call("leaderboard", {}, () => core.leaderboard(localAdapter));
export const listPosts = () => call("listPosts", {}, () => core.listPosts(localAdapter));
export const sendContact = (input) => call("sendContact", input, () => core.sendContact(localAdapter, input));

// ----- Payments -----

// Starts the M-Pesa prompt. In demo mode it returns { demo: true } and the page shows a pretend prompt.
export async function startPayment(reg, phone) {
  const cfg = await getConfig();
  if (cfg.payments === "demo") return { demo: true };
  if (cfg.data !== "supabase" && !phone) phone = (await core.getRegistration(localAdapter, reg.id))?.phone;
  const res = await fetch("/api/mpesa/stkpush/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ registrationId: reg.id, phone, amount: reg.amount, reference: "PLAYKE" + reg.id.slice(0, 6).toUpperCase() }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Couldn't reach M-Pesa.");
  if (cfg.data !== "supabase") await core.setCheckout(localAdapter, reg.id, json.checkoutRequestId);
  return json;
}

// Asks whether the payment went through. Returns { state, message, registration }.
export async function checkPayment(reg, checkoutRequestId) {
  const cfg = await getConfig();
  if (cfg.data === "supabase") {
    const out = await server("confirmPayment", { id: reg.id });
    const state = out.status !== "pending_payment" ? "paid" : out.payment_state || "pending";
    return { state, message: out.message, registration: out };
  }
  const res = await fetch("/api/mpesa/query/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ checkoutRequestId }),
  });
  const q = await res.json().catch(() => ({ state: "pending" }));
  if (q.state === "paid") return { ...q, registration: core.publicRegistration(await core.markPaid(localAdapter, reg.id, {})) };
  return q;
}

// Demo mode only: pretend the customer entered their PIN.
export async function approveDemoPayment(reg) {
  if (await isServer()) return server("confirmPayment", { id: reg.id, demo: true });
  return core.publicRegistration(await core.markPaid(localAdapter, reg.id, { receipt: "DEMO" + Date.now().toString(36).toUpperCase() }));
}

// ----- Admin -----

export async function adminLogin(password) {
  if (await isServer()) {
    window.sessionStorage.setItem(ADMIN_KEY, password);
    try {
      await server("checkAdmin", {}, true);
      return true;
    } catch (e) {
      window.sessionStorage.removeItem(ADMIN_KEY);
      throw e;
    }
  }
  if (password !== DEMO_ADMIN_PASSWORD) throw new Error("Wrong admin password.");
  window.sessionStorage.setItem(ADMIN_KEY, password);
  return true;
}

export function adminLoggedIn() {
  return Boolean(adminPass());
}

export function adminLogout() {
  window.sessionStorage.removeItem(ADMIN_KEY);
}

const adminCall = (action, localFn) => async (...args) => {
  if (await isServer()) return server(action, localFn.payload(...args), true);
  return localFn.run(...args);
};

const A = (action, toPayload, run) => async (...args) =>
  (await isServer()) ? server(action, toPayload(...args), true) : run(...args);

export const admin = {
  getTournament: A("adminGetTournament", (id) => ({ id }), (id) => core.getTournament(localAdapter, id, { admin: true })),
  saveTournament: A("saveTournament", (t) => t, (t) => core.saveTournament(localAdapter, t)),
  setRegistrationStatus: A("setRegistrationStatus", (id, status) => ({ id, status }), (id, status) => core.setRegistrationStatus(localAdapter, id, status)),
  generateBracket: A("generateBracket", (id) => ({ id }), (id) => core.generateBracket(localAdapter, id)),
  reportResult: A(
    "reportResult",
    (matchId, winnerId, scoreA, scoreB) => ({ matchId, winnerId, scoreA, scoreB }),
    (matchId, winnerId, scoreA, scoreB) => core.reportResult(localAdapter, matchId, winnerId, scoreA, scoreB)
  ),
  listOutbox: A("listOutbox", () => ({}), () => core.listOutbox(localAdapter)),
  listMessages: A("listMessages", () => ({}), () => core.listMessages(localAdapter)),
  savePost: A("savePost", (p) => p, (p) => core.savePost(localAdapter, p)),
  deletePost: A("deletePost", (id) => ({ id }), (id) => core.deletePost(localAdapter, id)),
};

export { resetDemoData };

// Bookings made on this device, so players can find theirs again.
const MINE = "playke-my-bookings";
export function rememberBooking(regId) {
  const list = myBookings();
  if (!list.includes(regId)) window.localStorage.setItem(MINE, JSON.stringify([...list, regId]));
}
export function myBookings() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(MINE) || "[]");
  } catch (e) {
    return [];
  }
}

export function formatKsh(n) {
  return "Ksh " + Number(n || 0).toLocaleString("en-KE");
}

export function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString("en-KE", {
      timeZone: "Africa/Nairobi",
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch (e) {
    return iso;
  }
}
