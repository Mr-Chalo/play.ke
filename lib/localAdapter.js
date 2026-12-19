// Demo adapter: keeps everything in this browser's localStorage.
import { seedData } from "./seed";

const KEY = "playke-demo-v2";

function load() {
  if (typeof window === "undefined") return seedData();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  const data = seedData();
  save(data);
  return data;
}

function save(data) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("playke-data"));
}

export const localAdapter = {
  async list(table) {
    return load()[table] || [];
  },
  async insert(table, row) {
    const d = load();
    d[table] = [...(d[table] || []), row];
    save(d);
    return row;
  },
  async update(table, id, patch) {
    const d = load();
    d[table] = (d[table] || []).map((r) => (r.id === id ? { ...r, ...patch } : r));
    save(d);
  },
  async removeWhere(table, field, value) {
    const d = load();
    d[table] = (d[table] || []).filter((r) => r[field] !== value);
    save(d);
  },
};

export function resetDemoData() {
  save(seedData());
}
