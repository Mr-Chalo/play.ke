import { mpesaMode, stkQuery } from "@/lib/server/mpesa";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });
  if (mpesaMode() === "demo") return res.status(400).json({ error: "Payments are in demo mode." });
  const id = req.body?.checkoutRequestId;
  if (!id) return res.status(400).json({ error: "checkoutRequestId is missing." });
  try {
    return res.json(await stkQuery(id));
  } catch (e) {
    return res.status(502).json({ error: e.message });
  }
}
