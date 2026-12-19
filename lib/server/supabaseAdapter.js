// Server-only adapter for Supabase (Postgres) through its REST API.
// Needs SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. The service key never reaches the browser.
const url = () => process.env.SUPABASE_URL;
const key = () => process.env.SUPABASE_SERVICE_ROLE_KEY;

export function supabaseConfigured() {
  return Boolean(url() && key());
}

async function rest(path, { method = "GET", body, prefer } = {}) {
  const res = await fetch(`${url()}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: key(),
      Authorization: `Bearer ${key()}`,
      "Content-Type": "application/json",
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`Database error (${res.status}): ${await res.text()}`);
  if (res.status === 204) return null;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

const enc = encodeURIComponent;

export const supabaseAdapter = {
  async list(table) {
    return rest(`${table}?select=*`);
  },
  async insert(table, row) {
    const out = await rest(table, { method: "POST", body: row, prefer: "return=representation" });
    return out?.[0] || row;
  },
  async update(table, id, patch) {
    await rest(`${table}?id=eq.${enc(id)}`, { method: "PATCH", body: patch, prefer: "return=minimal" });
  },
  async removeWhere(table, field, value) {
    await rest(`${table}?${field}=eq.${enc(value)}`, { method: "DELETE", prefer: "return=minimal" });
  },
};
