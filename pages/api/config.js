import { mpesaMode } from "@/lib/server/mpesa";
import { supabaseConfigured } from "@/lib/server/supabaseAdapter";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.json({ payments: mpesaMode(), data: supabaseConfigured() ? "supabase" : "demo" });
}
