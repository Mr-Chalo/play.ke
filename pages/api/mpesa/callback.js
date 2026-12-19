// Safaricom calls this URL when the customer finishes (or cancels) the prompt.
// Anyone can call a public URL, so we re-check the payment with Safaricom before trusting it.
import { mpesaMode, stkQuery } from "@/lib/server/mpesa";
import { supabaseAdapter as db, supabaseConfigured } from "@/lib/server/supabaseAdapter";
import * as core from "@/lib/core";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  try {
    const cb = req.body?.Body?.stkCallback;
    if (cb && String(cb.ResultCode) === "0" && supabaseConfigured() && mpesaMode() !== "demo") {
      const check = await stkQuery(cb.CheckoutRequestID);
      if (check.state === "paid") {
        const items = cb.CallbackMetadata?.Item || [];
        const receipt = items.find((i) => i.Name === "MpesaReceiptNumber")?.Value || null;
        await core.markPaidByCheckout(db, cb.CheckoutRequestID, receipt);
      }
    }
  } catch (e) {
    console.error("M-Pesa callback error", e);
  }
  // Always acknowledge so Safaricom stops retrying.
  res.json({ ResultCode: 0, ResultDesc: "Accepted" });
}
