// Kenyan phone helpers. M-Pesa wants 2547XXXXXXXX or 2541XXXXXXXX.
export function normalizeKePhone(input) {
  const digits = String(input || "").replace(/\D/g, "");
  let p = digits;
  if (p.startsWith("254")) p = p.slice(3);
  else if (p.startsWith("0")) p = p.slice(1);
  if (!/^(7|1)\d{8}$/.test(p)) return null;
  return "254" + p;
}

export function maskPhone(phone) {
  if (!phone) return "";
  const s = String(phone);
  return s.slice(0, 5) + "****" + s.slice(-3);
}
