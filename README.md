# Play KE

Mobile gaming tournaments in Kenya: players book a slot, pay the entry fee by M-Pesa and follow the bracket live.

Built with Next.js (pages router). Deploys on Vercel.

## Pages

- `/tournaments/` lists every tournament, with a filter per game.
- `/tournament/?id=...` shows one tournament: details, the booking form, M-Pesa payment, the teams and the live bracket.
- `/admin/` is the organiser page: create and edit tournaments, see registrations and payments, mark cash payments, draw the bracket and enter results.

## Three ways to run it

The site picks its mode from environment variables. Nothing secret lives in the code.

| Mode | What you set | What happens |
| --- | --- | --- |
| Demo | nothing | Payments are simulated (a clearly marked pretend prompt). Bookings are saved in each visitor's browser. Admin password is `admin`. |
| M-Pesa sandbox | the `MPESA_*` variables with Daraja sandbox keys | Real STK prompts from Safaricom's test system. No real money moves. |
| Live | Supabase variables, `ADMIN_PASSWORD`, and `MPESA_ENV=production` with your own Paybill or Till | Real payments, bookings shared by everyone. |

See `.env.example` for every variable.

### Switching on the M-Pesa sandbox

1. Create a free account at developer.safaricom.co.ke and create an app with "Lipa Na M-Pesa Sandbox" ticked.
2. Copy the app's Consumer Key and Consumer Secret, and the sandbox passkey from the test credentials page.
3. In Vercel, add `MPESA_ENV=sandbox`, `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET`, `MPESA_SHORTCODE=174379`, `MPESA_PASSKEY`, and `MPESA_CALLBACK_URL=https://<your-site>/api/mpesa/callback/`.
4. Redeploy. The banner on the tournament pages changes to "M-Pesa sandbox".

The sandbox sends prompts only to Safaricom's test numbers, so use the test number Daraja shows you.

### Switching on the shared database (Supabase)

1. Create a free project at supabase.com.
2. Open SQL Editor, paste `supabase/schema.sql` and run it.
3. In Project Settings > API, copy the Project URL and the `service_role` key.
4. In Vercel, add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and an `ADMIN_PASSWORD` of your choice, then redeploy.

The `service_role` key is only used on the server. Never put it in a `NEXT_PUBLIC_` variable.

### Going live with real money

You need your own M-Pesa Paybill or Till number with Lipa na M-Pesa Online (STK push) enabled, and a Daraja app that has gone live for it. Then set `MPESA_ENV=production`, your shortcode, your live passkey and keys. Live payments require the Supabase database, so every payment is checked with Safaricom on the server before a slot is confirmed.

## Phone app

The site is an installable web app (PWA): `public/manifest.json`, `public/sw.js` and the icons in `public/icons/`. On Android, Chrome offers an "Install app" button. On iPhone, use Share > Add to Home Screen. A Play Store listing can be made later by wrapping the same site (Trusted Web Activity).

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000/tournaments/.

`STATIC_DEMO=1 npm run build` builds a static copy (without the `pages/api` folder) for hosts that only serve files; it runs in demo mode only.

## How the code is laid out

- `lib/core.js` has the booking rules (register, pay, bracket, results). It runs in the browser in demo mode and on the server with Supabase.
- `lib/bracket.js` builds single-elimination brackets, with byes, and moves winners on.
- `lib/localAdapter.js` stores demo data in the browser; `lib/server/supabaseAdapter.js` stores it in Supabase.
- `lib/server/mpesa.js` talks to Daraja (STK push and status query).
- `pages/api/` holds the server routes: `config`, `store`, `mpesa/stkpush`, `mpesa/query`, `mpesa/callback`.
