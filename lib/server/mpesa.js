// M-Pesa Daraja STK push ("Lipa na M-Pesa Online").
// With no keys set, the site runs in demo mode and never calls Safaricom.
const BASE = {
  sandbox: "https://sandbox.safaricom.co.ke",
  production: "https://api.safaricom.co.ke",
};

export function mpesaMode() {
  const env = process.env.MPESA_ENV === "production" ? "production" : "sandbox";
  const ready =
    process.env.MPESA_CONSUMER_KEY &&
    process.env.MPESA_CONSUMER_SECRET &&
    process.env.MPESA_SHORTCODE &&
    process.env.MPESA_PASSKEY &&
    process.env.MPESA_CALLBACK_URL;
  if (!ready) return "demo";
  return env === "production" ? "live" : "sandbox";
}

function base() {
  return process.env.MPESA_ENV === "production" ? BASE.production : BASE.sandbox;
}

// Daraja wants yyyyMMddHHmmss. We use Kenya time.
function timestamp() {
  const d = new Date(Date.now() + 3 * 60 * 60 * 1000);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(
    d.getUTCSeconds()
  )}`;
}

async function token() {
  const auth = Buffer.from(`${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`).toString("base64");
  const res = await fetch(`${base()}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  if (!res.ok) throw new Error(`M-Pesa sign-in failed (${res.status})`);
  const json = await res.json();
  return json.access_token;
}

function password(ts) {
  return Buffer.from(`${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${ts}`).toString("base64");
}

export async function stkPush({ phone, amount, reference, description }) {
  const ts = timestamp();
  const access = await token();
  const shortcode = process.env.MPESA_SHORTCODE;
  const res = await fetch(`${base()}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: { Authorization: `Bearer ${access}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      BusinessShortCode: shortcode,
      Password: password(ts),
      Timestamp: ts,
      TransactionType: process.env.MPESA_TRANSACTION_TYPE || "CustomerPayBillOnline",
      Amount: Math.round(amount),
      PartyA: phone,
      PartyB: process.env.MPESA_PARTY_B || shortcode,
      PhoneNumber: phone,
      CallBackURL: process.env.MPESA_CALLBACK_URL,
      AccountReference: String(reference).slice(0, 12),
      TransactionDesc: String(description || "Entry fee").slice(0, 13),
    }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.ResponseCode !== "0") {
    throw new Error(json.errorMessage || json.ResponseDescription || `M-Pesa request failed (${res.status})`);
  }
  return { checkoutRequestId: json.CheckoutRequestID, message: json.CustomerMessage };
}

// Returns { state: "pending" | "paid" | "failed", message }
export async function stkQuery(checkoutRequestId) {
  const ts = timestamp();
  const access = await token();
  const res = await fetch(`${base()}/mpesa/stkpushquery/v1/query`, {
    method: "POST",
    headers: { Authorization: `Bearer ${access}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      BusinessShortCode: process.env.MPESA_SHORTCODE,
      Password: password(ts),
      Timestamp: ts,
      CheckoutRequestID: checkoutRequestId,
    }),
  });
  const json = await res.json().catch(() => ({}));
  // While the customer hasn't answered, Daraja replies with an error code.
  if (json.errorCode === "500.001.1001" || (!res.ok && !json.ResultCode)) {
    return { state: "pending", message: "Waiting for the customer to enter their PIN." };
  }
  if (String(json.ResultCode) === "0") return { state: "paid", message: json.ResultDesc };
  return { state: "failed", message: json.ResultDesc || "Payment was not completed." };
}
