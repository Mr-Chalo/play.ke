import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import Bracket from "@/components/Bracket";
import Lines from "@/components/Lines";
import ModeBanner from "@/components/ModeBanner";
import MpesaPrompt from "@/components/MpesaPrompt";
import { formatDate, formatKsh, getDashboard, rememberBooking } from "@/lib/api";
import { GAMES, STATUS_LABEL } from "@/lib/core";

// Players-only tournament view. The booking link is the ticket, so keep it private.
export default function Dashboard() {
  const router = useRouter();
  const id = typeof router.query.booking === "string" ? router.query.booking : null;
  const [d, setD] = useState(null);
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);
  const [copied, setCopied] = useState("");

  const load = useCallback(async () => {
    if (!id) return;
    try {
      const out = await getDashboard(id);
      if (!out) return setError("We couldn't find that booking.");
      rememberBooking(id);
      setD(out);
    } catch (e) {
      setError(e.message);
    }
  }, [id]);

  useEffect(() => {
    if (router.isReady && !id) setError("Open this page from your booking link.");
    load();
  }, [load, router.isReady, id]);

  // Approval can come any time, so look again every 20 seconds while the page is open.
  useEffect(() => {
    if (!d || d.registration.status === "approved") return;
    const t = setInterval(load, 20000);
    return () => clearInterval(t);
  }, [d, load]);

  const copy = async (label, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 1500);
    } catch (e) {}
  };

  if (error)
    return (
      <div className="pk_page">
        <div className="container">
          <p className="pk_error">{error}</p>
          <Link href="/profile/" className="pk_btn ghost">
            See my bookings
          </Link>
        </div>
      </div>
    );
  if (!d)
    return (
      <div className="pk_page">
        <div className="container">
          <p className="pk_muted">Loading…</p>
        </div>
      </div>
    );

  const { registration: r, tournament: t, teams, matches, room, messages } = d;
  const status = r.status;

  return (
    <>
      <Head>
        <title>My dashboard · {t.title} | Play KE</title>
        <meta name="robots" content="noindex" />
      </Head>
      <div className="pk_page">
        <div className="container">
          <ModeBanner />
          <div className="subtitle">Players only</div>
          <h1 style={{ fontSize: "clamp(26px, 5vw, 36px)", marginTop: 10 }}>{t.title}</h1>
          <p className="pk_muted">
            {GAMES[t.game]?.name} · {t.format} · {formatDate(t.starts_at)}
          </p>

          <div className="pk_panel mt-2">
            <div className="flex flex-sb" style={{ flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <div>
                <h3 style={{ marginBottom: 4 }}>{r.team_name}</h3>
                <span className="pk_muted pk_small">
                  {r.player_name} · UID {r.game_uid}
                  {r.mpesa_receipt ? ` · M-Pesa ${r.mpesa_receipt}` : ""}
                </span>
              </div>
              <span className={`pk_tag ${status}`} style={{ fontSize: 14, padding: "4px 12px" }}>
                {STATUS_LABEL[status]}
              </span>
            </div>
            {status === "pending_payment" && (
              <>
                <p className="mt-1">Your slot isn&apos;t held until you pay the {formatKsh(r.amount)} entry fee.</p>
                {t.status === "open" && (
                  <button className="pk_btn mt-1" onClick={() => setPaying(true)}>
                    Pay {formatKsh(r.amount)} by M-Pesa
                  </button>
                )}
              </>
            )}
            {status === "pending_approval" && <p className="mt-1">Payment received. The organisers are checking your details, and this page updates once you&apos;re approved.</p>}
            {status === "rejected" && <p className="mt-1">The organisers couldn&apos;t approve this booking. Contact them about your entry fee.</p>}
          </div>

          <div className="pk_panel">
            <h3>Room details</h3>
            {room && (room.room_id || room.room_password) ? (
              <div className="pk_room">
                <div>
                  <small className="pk_muted">Room ID</small>
                  <b>{room.room_id || "Not posted yet"}</b>
                  {room.room_id && (
                    <button className="pk_btn small ghost mt-1" onClick={() => copy("id", room.room_id)}>
                      {copied === "id" ? "Copied" : "Copy"}
                    </button>
                  )}
                </div>
                <div>
                  <small className="pk_muted">Password</small>
                  <b>{room.room_password || "Not posted yet"}</b>
                  {room.room_password && (
                    <button className="pk_btn small ghost mt-1" onClick={() => copy("pw", room.room_password)}>
                      {copied === "pw" ? "Copied" : "Copy"}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <p className="pk_muted">
                {room ? "The organisers post the room ID and password here just before the first match." : "The room ID and password show here once your booking is approved."}
              </p>
            )}
          </div>

          <div className="pk_two">
            <div>
              <div className="pk_panel">
                <h3>Bracket</h3>
                <Bracket matches={matches} teams={teams} />
              </div>
              {messages?.length > 0 && (
                <div className="pk_panel">
                  <h3>Your confirmation</h3>
                  <p className="pk_muted pk_small">In this demo, the SMS and email are shown here and not sent.</p>
                  {messages.map((m) => (
                    <div className="pk_notice" key={m.id}>
                      <b>{m.channel === "sms" ? "SMS" : "Email"}</b> · {m.body}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              <div className="pk_panel">
                <h3>Prizes</h3>
                {t.prize_breakdown ? <Lines text={t.prize_breakdown} /> : <p className="pk_muted">Prize pool {formatKsh(t.prize_pool)}</p>}
                {t.schedule && (
                  <>
                    <h3 className="mt-2">Schedule</h3>
                    <ul className="pk_teams">
                      {t.schedule.split("\n").filter(Boolean).map((l, i) => (
                        <li key={i}>{l}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
              <div className="pk_panel">
                <h3>Approved participants ({teams.length})</h3>
                <ul className="pk_teams">
                  {teams.map((x) => (
                    <li key={x.id}>
                      <span>{x.team_name}</span>
                      {x.id === r.id && <span className="pk_tag approved">You</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <p className="pk_muted pk_small">Keep this page&apos;s link private. Anyone with it can see your room details.</p>
        </div>
      </div>
      {paying && (
        <MpesaPrompt
          registration={r}
          tournament={t}
          onPaid={load}
          onDone={() => {
            setPaying(false);
            load();
          }}
          onClose={() => {
            setPaying(false);
            load();
          }}
        />
      )}
    </>
  );
}
