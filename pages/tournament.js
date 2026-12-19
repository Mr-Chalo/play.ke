import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState } from "react";
import Bracket from "@/components/Bracket";
import ModeBanner from "@/components/ModeBanner";
import MpesaPrompt from "@/components/MpesaPrompt";
import { formatDate, formatKsh, getRegistration, getTournament, myBookings, register, rememberBooking } from "@/lib/api";
import { champion } from "@/lib/bracket";
import { GAMES, STATUS_LABEL } from "@/lib/core";
import { normalizeKePhone } from "@/lib/phone";
import { loadProfile } from "@/lib/profile";
import Lines from "@/components/Lines";

export default function TournamentPage() {
  const router = useRouter();
  const id = typeof router.query.id === "string" ? router.query.id : null;
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ playerName: "", gameUid: "", phone: "", teamName: "", email: "" });
  const [method, setMethod] = useState("mpesa");
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [paying, setPaying] = useState(null);
  const [mine, setMine] = useState([]);

  const load = useCallback(async () => {
    if (!id) return;
    try {
      const d = await getTournament(id);
      if (!d) return setError("We couldn't find that tournament.");
      setData(d);
      const regs = await Promise.all(myBookings().map((r) => getRegistration(r).catch(() => null)));
      setMine(regs.filter((r) => r && r.tournament_id === id));
    } catch (e) {
      setError(e.message);
    }
  }, [id]);

  useEffect(() => {
    if (router.isReady && !id) setError("No tournament was picked.");
    load();
  }, [load, router.isReady, id]);

  // Name and details come from the player's profile when they have one.
  useEffect(() => {
    const p = loadProfile();
    if (p) setForm((f) => ({ ...f, playerName: f.playerName || p.name || "", gameUid: f.gameUid || p.uid || "", phone: f.phone || p.phone || "", email: f.email || p.email || "" }));
  }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setFormError("");
    setBusy(true);
    try {
      const reg = await register({ ...form, tournamentId: id });
      rememberBooking(reg.id);
      setPaying({ ...reg, phone: normalizeKePhone(form.phone) });
    } catch (err) {
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (error)
    return (
      <div className="pk_page">
        <div className="container">
          <p className="pk_error">{error}</p>
          <Link href="/tournaments/" className="pk_btn ghost">
            See all tournaments
          </Link>
        </div>
      </div>
    );

  if (!data)
    return (
      <div className="pk_page">
        <div className="container">
          <p className="pk_muted">Loading…</p>
        </div>
      </div>
    );

  const { tournament: t, teams, matches } = data;
  const left = Math.max(0, t.slots - (t.taken_count || 0));
  const canRegister = t.status === "open" && left > 0;
  const squad = !/1v1|solo/i.test(t.format || "");
  const champ = champion(matches);
  const names = Object.fromEntries(teams.map((x) => [x.id, x.team_name]));

  return (
    <>
      <Head>
        <title>{t.title} | Play KE</title>
      </Head>
      <div className="pk_page">
        <div className="container">
          <ModeBanner />
          <div className="pk_hero">
            <img src={GAMES[t.game]?.image} alt={GAMES[t.game]?.name} />
            <div>
              <div className="subtitle">{GAMES[t.game]?.name}</div>
              <h1 style={{ fontSize: "clamp(28px, 5vw, 38px)", marginTop: 10 }}>{t.title}</h1>
              <div className="pk_muted">{t.description}</div>
            </div>
          </div>
          <div className="pk_stats" style={{ marginBottom: 24 }}>
            <div className="pk_stat">
              <small>Starts</small>
              <b>{formatDate(t.starts_at)}</b>
            </div>
            <div className="pk_stat">
              <small>Entry fee</small>
              <b>{formatKsh(t.entry_fee)}</b>
            </div>
            <div className="pk_stat">
              <small>Prize pool</small>
              <b>{formatKsh(t.prize_pool)}</b>
            </div>
            <div className="pk_stat">
              <small>Format</small>
              <b>{t.format}</b>
            </div>
            <div className="pk_stat">
              <small>Slots taken</small>
              <b>
                {t.taken_count || 0}/{t.slots}
              </b>
            </div>
          </div>

          <div className="pk_two">
            <div>
              {mine.length > 0 && (
                <div className="pk_panel">
                  <h3>Your booking</h3>
                  <ul className="pk_teams">
                    {mine.map((r) => (
                      <li key={r.id}>
                        <span>{r.team_name}</span>
                        <span>
                          <span className={`pk_tag ${r.status}`}>{STATUS_LABEL[r.status]}</span>{" "}
                          {r.status === "pending_payment" && canRegister ? (
                            <button className="pk_btn small" onClick={() => setPaying({ ...r, phone: normalizeKePhone(form.phone) })}>
                              Pay {formatKsh(r.amount)}
                            </button>
                          ) : (
                            <Link className="pk_btn small" href={`/dashboard/?booking=${r.id}`}>
                              Dashboard
                            </Link>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {champ && <div className="pk_champion" style={{ marginBottom: 24 }}>🏆 Champion: {names[champ]}</div>}

              <div className="pk_panel">
                <h3>{t.status === "finished" ? "Results" : "Bracket"}</h3>
                <Bracket matches={matches} teams={teams} hideChampion />
              </div>

              {(t.prize_breakdown || t.schedule) && (
                <div className="pk_panel">
                  {t.prize_breakdown && (
                    <>
                      <h3>Prizes</h3>
                      <Lines text={t.prize_breakdown} />
                    </>
                  )}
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
              )}
            </div>

            <div>
              <div className="pk_panel">
                <h3>{canRegister ? "Book your slot" : "Registration"}</h3>
                {canRegister ? (
                  <form className="pk_form" onSubmit={submit}>
                    <label htmlFor="playerName">Your name</label>
                    <input id="playerName" value={form.playerName} onChange={set("playerName")} required maxLength={60} autoComplete="name" />
                    <label htmlFor="gameUid">Game UID</label>
                    <input id="gameUid" value={form.gameUid} onChange={set("gameUid")} required maxLength={40} inputMode="numeric" />
                    <label htmlFor="phone">M-Pesa phone number</label>
                    <input id="phone" value={form.phone} onChange={set("phone")} required placeholder="0712 345 678" inputMode="tel" autoComplete="tel" />
                    {squad && (
                      <>
                        <label htmlFor="teamName">Team name</label>
                        <input id="teamName" value={form.teamName} onChange={set("teamName")} required maxLength={40} />
                      </>
                    )}
                    <label htmlFor="email">Email for your confirmation (optional)</label>
                    <input id="email" type="email" value={form.email} onChange={set("email")} maxLength={120} autoComplete="email" />

                    <label>Pay with</label>
                    <div className="pk_pay_methods">
                      <button type="button" className={`pk_pay_option ${method === "mpesa" ? "active" : ""}`} onClick={() => setMethod("mpesa")}>
                        M-Pesa
                        <small>Prompt on your phone</small>
                      </button>
                      <button type="button" className="pk_pay_option" disabled title="Coming soon">
                        Card or PayPal
                        <small>Coming soon</small>
                      </button>
                    </div>

                    {formError && <p className="pk_error">{formError}</p>}
                    <button className="pk_btn mt-2" style={{ width: "100%" }} disabled={busy}>
                      {busy ? "Booking…" : `Pay ${formatKsh(t.entry_fee)} by M-Pesa`}
                    </button>
                    <p className="pk_muted pk_small mt-1">After you pay, the organisers approve your booking and your dashboard shows the room details.</p>
                  </form>
                ) : (
                  <p className="pk_muted">
                    {t.status === "open" ? "All slots are taken." : t.status === "finished" ? "This tournament is over." : "Registration is closed."}
                  </p>
                )}
              </div>

              <div className="pk_panel">
                <h3>Approved teams ({teams.length})</h3>
                {teams.length ? (
                  <ul className="pk_teams">
                    {teams.map((x) => (
                      <li key={x.id}>
                        <span>{x.team_name}</span>
                        <span className="pk_tag approved">Approved</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="pk_muted">No approved teams yet. Be the first.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {paying && (
        <MpesaPrompt
          registration={paying}
          tournament={t}
          onPaid={() => load()}
          onDone={() => router.push(`/dashboard/?booking=${paying.id}`)}
          onClose={() => {
            setPaying(null);
            load();
          }}
        />
      )}
    </>
  );
}
