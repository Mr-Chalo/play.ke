// Player profile. For now it is kept on this device; with player accounts
// (Supabase Auth) it would move to the database.
const KEY = "playke-profile";

export function loadProfile() {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || "null");
  } catch (e) {
    return null;
  }
}

export function saveProfile(p) {
  window.localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new Event("playke-profile"));
}

export function clearProfile() {
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("playke-profile"));
}
