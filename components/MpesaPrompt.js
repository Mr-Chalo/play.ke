import { useEffect, useRef, useState } from "react";
import { approveDemoPayment, checkPayment, formatKsh, getConfig, startPayment } from "@/lib/api";
import { maskPhone } from "@/lib/phone";

// Runs the M-Pesa step for one booking.
// Demo mode: shows a clearly marked pretend prompt. Sandbox/live: sends a real STK push and waits for the result.
export default function MpesaPrompt({ registration, tournament, onPaid, onClose, onDone }) {
  const [stage, setStage] = useState("starting"); // starting | demo | waiting | paid | failed
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState("demo");
  const timer = useRef(null);
  const tries = useRef(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cfg = await getConfig();
      if (cancelled) return;
      setMode(cfg.payments);
      try {
        const out = await startPayment(registration, registration.phone);
        if (cancelled) return;
        if (out.demo) return setStage("demo");
        setStage("waiting");
        setMessage(out.message || "Check your phone and enter your M-Pesa PIN.");
        const poll = async () => {
          tries.current += 1;
          try {
            const r = await checkPayment(registration, out.checkoutRequestId);
            if (cancelled) return;
            if (r.state === "paid") {
              setStage("paid");
              onPaid?.(r.registration);
              return;
            }
            if (r.state === "failed") {
              setStage("failed");
              setMessage(r.message || "The payment didn't go through.");
              return;
            }
          } catch (e) {}
          if (tries.current < 30) timer.current = setTimeout(poll, 4000);
          else {
            setStage("failed");
            setMessage("We didn't hear back from M-Pesa. If you paid, it will show once confirmed.");
          }
        };
        timer.current = setTimeout(poll, 5000);
      } catch (e) {
        if (!cancelled) {
          setStage("failed");
          setMessage(e.message);
        }
      }
    })();
    return () => {
      cancelled = true;
      clearTimeout(timer.current);
    };
  }, [registration.id]);

  const approve = async () => {
    setStage("starting");
    const reg = await approveDemoPayment(registration);
    setStage("paid");
    onPaid?.(reg);
  };

  return (
    <div className="pk_modal_bg" role="dialog" aria-modal="true">
      <div className="pk_modal">
        <div className="pk_modal_head">
          {mode === "demo" ? "M-Pesa prompt (demo)" : "Lipa na M-Pesa"}
          <small>{mode === "demo" ? "Simulated, no money moves" : mode === "sandbox" ? "Safaricom sandbox test" : "Play KE"}</small>
        </div>
        <div className="pk_modal_body">
          {stage === "starting" && <div className="pk_spinner" />}
          {stage === "demo" && (
            <p>
              On a real phone, M-Pesa would now ask <b>{registration.phone ? maskPhone(registration.phone) : "your phone"}</b> to pay <b>{formatKsh(registration.amount)}</b> to{" "}
              <b>Play KE</b> for <b>{tournament.title}</b>. In this demo, choose what the player does.
            </p>
          )}
          {stage === "waiting" && (
            <>
              <div className="pk_spinner" />
              <p>
                We sent a prompt to <b>{registration.phone ? maskPhone(registration.phone) : "your phone"}</b> for <b>{formatKsh(registration.amount)}</b>. {message}
              </p>
            </>
          )}
          {stage === "paid" && (
            <p>
              <b className="pk_ok">Payment received.</b> {registration.team_name} is booked for {tournament.title} and waiting for the
              organisers to approve it.
            </p>
          )}
          {stage === "failed" && <p>{message}</p>}
        </div>
        <div className="pk_modal_actions">
          {stage === "demo" && (
            <>
              <button className="cancel" onClick={onClose}>
                Player cancels
              </button>
              <button className="approve" onClick={approve}>
                Player pays
              </button>
            </>
          )}
          {(stage === "waiting" || stage === "failed" || stage === "starting") && (
            <button className="cancel" onClick={onClose}>
              Close
            </button>
          )}
          {stage === "paid" && (
            <button className="approve" onClick={() => (onDone ? onDone() : onClose())}>
              Open my dashboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
