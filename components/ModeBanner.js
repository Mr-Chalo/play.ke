import { useEffect, useState } from "react";
import { getConfig } from "@/lib/api";

// Tells visitors plainly when no real money moves.
export default function ModeBanner() {
  const [cfg, setCfg] = useState(null);
  useEffect(() => {
    getConfig().then(setCfg);
  }, []);
  if (!cfg || cfg.payments === "live") return null;
  return (
    <div className="pk_banner">
      {cfg.payments === "demo" ? (
        <>
          <strong>Demo mode.</strong> Payments are simulated and no money moves.
          {cfg.data === "demo" && " Bookings are saved in this browser only."}
        </>
      ) : (
        <>
          <strong>M-Pesa sandbox.</strong> Prompts come from Safaricom&apos;s test system, so no real money moves.
          {cfg.data === "demo" && " Bookings are saved in this browser only."}
        </>
      )}
    </div>
  );
}
