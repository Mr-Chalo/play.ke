import Head from "next/head";
import { useCallback, useEffect, useState } from "react";
import Bracket from "@/components/Bracket";
import ModeBanner from "@/components/ModeBanner";
import { InboxAdmin, NewsAdmin, OutboxAdmin } from "@/components/AdminExtras";
import {
  admin,
  adminLoggedIn,
  adminLogin,
  adminLogout,
  DEMO_ADMIN_PASSWORD,
  formatDate,
  formatKsh,
  getConfig,
  listTournaments,
  resetDemoData,
} from "@/lib/api";
import { GAMES, STATUS_LABEL } from "@/lib/core";
import { maskPhone } from "@/lib/phone";

const EMPTY = {
  title: "",
  game: "pubg",
  format: "Squads (4 players)",
  starts_at: "",
  entry_fee: 300,
  slots: 8,
  prize_pool: 10000,
  prize_breakdown: "1st: Ksh 6,000\n2nd: Ksh 3,000\n3rd: Ksh 1,000",
  schedule: "",
  description: "",
  room_id: "",
  room_password: "",
  status: "open",
};

// datetime-local wants "YYYY-MM-DDTHH:mm" in Kenya time.
function toLocalInput(iso) {
  if (!iso) return "";
  const d = new Date(new Date(iso).getTime() + 3 * 3600 * 1000);
  return d.toISOString().slice(0, 16);
}
function fromLocalInput(v) {
  return v ? `${v}:00+03:00` : "";
}

function Login({ onDone, cfg }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await adminLogin(pw);
      onDone();
    } catch (x) {
      setErr(x.message);
    }
  };
  return (
    <div className="pk_panel" style={{ maxWidth: 420 }}>
      <h3>Organiser sign-in</h3>
      <form className="pk_form" onSubmit={submit}>
        <label htmlFor="pw">Admin password</label>
        <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
        {err && <p className="pk_error">{err}</p>}
        <button className="pk_btn mt-2">Sign in</button>
      </form>
      {cfg?.data === "demo" && (
        <p className="pk_muted pk_small mt-1">
          Demo password: <b>{DEMO_ADMIN_PASSWORD}</b>
        </p>
      )}
    </div>
  );
}

function TournamentForm({ initial, onSaved, onCancel }) {
  const [f, setF] = useState({ ...initial, starts_at: toLocalInput(initial.starts_at) });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const saved = await admin.saveTournament({ ...f, starts_at: fromLocalInput(f.starts_at) });
      onSaved(saved);
    } catch (x) {
      setErr(x.message);
    }
  };
  return (
    <form className="pk_form pk_panel" onSubmit={submit}>
      <h3>{initial.id ? "Edit tournament" : "New tournament"}</h3>
      <label>Name</label>
      <input value={f.title} onChange={set("title")} required />
      <div className="pk_row">
        <div>
          <label>Game</label>
          <select value={f.game} onChange={set("game")}>
            {Object.entries(GAMES).map(([k, g]) => (
              <option key={k} value={k}>
                {g.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Format</label>
          <input value={f.format} onChange={set("format")} />
        </div>
      </div>
      <div className="pk_row">
        <div>
          <label>Starts (Kenya time)</label>
          <input type="datetime-local" value={f.starts_at} onChange={set("starts_at")} required />
        </div>
        <div>
          <label>Status</label>
          <select value={f.status} onChange={set("status")}>
            <option value="open">Registration open</option>
            <option value="closed">Registration closed</option>
            <option value="in_progress">Live now</option>
            <option value="finished">Finished</option>
          </select>
        </div>
      </div>
      <div className="pk_row">
        <div>
          <label>Entry fee (Ksh)</label>
          <input type="number" min="1" value={f.entry_fee} onChange={set("entry_fee")} />
        </div>
        <div>
          <label>Prize pool (Ksh)</label>
          <input type="number" min="0" value={f.prize_pool} onChange={set("prize_pool")} />
        </div>
      </div>
      <label>Slots</label>
      <select value={f.slots} onChange={set("slots")}>
        {[4, 8, 16, 32].map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
      <label>Description</label>
      <textarea rows={3} value={f.description} onChange={set("description")} />
      <div className="pk_row">
        <div>
          <label>Prize breakdown (one per line, like 1st: Ksh 6,000)</label>
          <textarea rows={4} value={f.prize_breakdown} onChange={set("prize_breakdown")} />
        </div>
        <div>
          <label>Schedule (one line per step)</label>
          <textarea rows={4} value={f.schedule} onChange={set("schedule")} />
        </div>
      </div>
      <div className="pk_row">
        <div>
          <label>Room ID (only approved players see it)</label>
          <input value={f.room_id} onChange={set("room_id")} autoComplete="off" />
        </div>
        <div>
          <label>Room password (only approved players see it)</label>
          <input value={f.room_password} onChange={set("room_password")} autoComplete="off" />
        </div>
      </div>
      {err && <p className="pk_error">{err}</p>}
      <div className="flex gap-1 mt-2">
        <button className="pk_btn">Save</button>
        <button type="button" className="pk_btn ghost" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default function Admin() {
  const [cfg, setCfg] = useState(null);
  const [authed, setAuthed] = useState(false);
  const [list, setList] = useState([]);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState("");
  const [tab, setTab] = useState("tournaments");

  useEffect(() => {
    getConfig().then(setCfg);
    setAuthed(adminLoggedIn());
  }, []);

  const refresh = useCallback(async () => {
    const l = await listTournaments();
    setList(l);
    const id = selected || l[0]?.id;
    if (id) {
      setSelected(id);
      setDetail(await admin.getTournament(id));
    }
  }, [selected]);

  useEffect(() => {
    if (authed) refresh().catch((e) => setMsg(e.message));
  }, [authed, refresh]);

  const act = async (fn, ok) => {
    setMsg("");
    try {
      await fn();
      if (ok) setMsg(ok);
      await refresh();
    } catch (e) {
      setMsg(e.message);
    }
  };

  const t = detail?.tournament;
  const paid = detail?.teams.filter((x) => x.status === "approved" || x.status === "pending_approval") || [];
  const approvedN = detail?.teams.filter((x) => x.status === "approved").length || 0;
  const collected = paid.reduce((s, x) => s + Number(x.amount || 0), 0);

  return (
    <>
      <Head>
        <title>Organiser | Play KE</title>
      </Head>
      <div className="pk_page">
        <div className="container">
          <ModeBanner />
          <div className="flex flex-sb pk_admin_head" style={{ alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <h2 className="title" style={{ fontSize: 40 }}>
              Organiser
            </h2>
            {authed && (
              <div className="flex gap-1" style={{ flexWrap: "wrap" }}>
                <button className="pk_btn" onClick={() => { setTab("tournaments"); setEditing(EMPTY); }}>
                  New tournament
                </button>
                {cfg?.data === "demo" && (
                  <button className="pk_btn ghost" onClick={() => act(async () => resetDemoData(), "Demo data reset.")}>
                    Reset demo data
                  </button>
                )}
                <button
                  className="pk_btn ghost"
                  onClick={() => {
                    adminLogout();
                    setAuthed(false);
                  }}
                >
                  Sign out
                </button>
              </div>
            )}
          </div>

          {!authed ? (
            <Login cfg={cfg} onDone={() => setAuthed(true)} />
          ) : (
            <>
              <div className="pk_tabs mt-2">
                {[
                  ["tournaments", "Tournaments and bookings"],
                  ["news", "News and blogs"],
                  ["inbox", "Contact messages"],
                  ["outbox", "Messages sent"],
                ].map(([k, label]) => (
                  <button key={k} className={`pk_chip ${tab === k ? "active" : ""}`} onClick={() => setTab(k)}>
                    {label}
                  </button>
                ))}
              </div>
              {tab === "news" && <NewsAdmin />}
              {tab === "inbox" && <InboxAdmin />}
              {tab === "outbox" && <OutboxAdmin />}
              {tab === "tournaments" && msg && <p className="pk_ok mt-1">{msg}</p>}
              {tab === "tournaments" && editing && (
                <TournamentForm
                  key={editing.id || "new"}
                  initial={editing}
                  onCancel={() => setEditing(null)}
                  onSaved={(saved) => {
                    setEditing(null);
                    setSelected(saved.id);
                    act(async () => {}, "Tournament saved.");
                  }}
                />
              )}
              {tab === "tournaments" && <div className="pk_admin_list mt-2">
                {list.map((x) => (
                  <button key={x.id} className={`pk_chip ${x.id === selected ? "active" : ""}`} onClick={() => setSelected(x.id)}>
                    {x.title}
                  </button>
                ))}
              </div>}

              {tab === "tournaments" && t && (
                <>
                  <div className="pk_panel">
                    <div className="flex flex-sb" style={{ flexWrap: "wrap", gap: 10 }}>
                      <div>
                        <h3>{t.title}</h3>
                        <div className="pk_muted pk_small">
                          {GAMES[t.game]?.name} · {formatDate(t.starts_at)} · entry {formatKsh(t.entry_fee)}
                        </div>
                      </div>
                      <div className="flex gap-1" style={{ flexWrap: "wrap" }}>
                        <button className="pk_btn ghost small" onClick={() => setEditing(t)}>
                          Edit
                        </button>
                        <a className="pk_btn ghost small" href={`/tournament/?id=${t.id}`}>
                          Public page
                        </a>
                      </div>
                    </div>
                    <div className="pk_stats">
                      <div className="pk_stat">
                        <small>Approved</small>
                        <b>
                          {approvedN}/{t.slots}
                        </b>
                      </div>
                      <div className="pk_stat">
                        <small>Waiting for you</small>
                        <b>{detail.teams.filter((x) => x.status === "pending_approval").length}</b>
                      </div>
                      <div className="pk_stat">
                        <small>Collected</small>
                        <b>{formatKsh(collected)}</b>
                      </div>
                      <div className="pk_stat">
                        <small>Awaiting payment</small>
                        <b>{detail.teams.filter((x) => x.status === "pending_payment").length}</b>
                      </div>
                    </div>
                  </div>

                  <div className="pk_panel">
                    <h3>Bookings</h3>
                    <div className="pk_table_wrap">
                      <table className="pk_table stack">
                        <thead>
                          <tr>
                            <th>Team</th>
                            <th>Player</th>
                            <th>Phone</th>
                            <th>Game UID</th>
                            <th>Status</th>
                            <th>Paid</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {detail.teams.map((r) => (
                            <tr key={r.id}>
                              <td data-l="Team">{r.team_name}</td>
                              <td data-l="Player">{r.player_name}</td>
                              <td data-l="Phone">{maskPhone(r.phone)}</td>
                              <td data-l="Game UID">{r.game_uid}</td>
                              <td data-l="Status">
                                <span className={`pk_tag ${r.status}`}>{STATUS_LABEL[r.status]}</span>
                              </td>
                              <td data-l="Paid">{r.mpesa_receipt || (r.payment_method === "cash" ? "Cash" : "")}</td>
                              <td data-l="" style={{ whiteSpace: "nowrap" }}>
                                {r.status === "pending_approval" && (
                                  <>
                                    <button className="pk_btn small green" onClick={() => act(() => admin.setRegistrationStatus(r.id, "approved"), `${r.team_name} approved. Confirmation queued.`)}>
                                      Approve
                                    </button>{" "}
                                    <button className="pk_btn small ghost" onClick={() => act(() => admin.setRegistrationStatus(r.id, "rejected"), `${r.team_name} rejected.`)}>
                                      Reject
                                    </button>
                                  </>
                                )}
                                {r.status === "pending_payment" && (
                                  <button
                                    className="pk_btn small ghost"
                                    onClick={() => act(() => admin.setRegistrationStatus(r.id, "pending_approval"), "Recorded as paid in cash.")}
                                  >
                                    Paid in cash
                                  </button>
                                )}
                                {r.status === "approved" && (
                                  <button className="pk_btn small ghost" onClick={() => act(() => admin.setRegistrationStatus(r.id, "rejected"), `${r.team_name} removed.`)}>
                                    Remove
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                          {!detail.teams.length && (
                            <tr>
                              <td colSpan={7} className="pk_muted">
                                No bookings yet.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                    <p className="pk_muted pk_small mt-1">
                      Approving a team queues their confirmation SMS and email. In this demo they are listed under Messages sent, and nothing is sent.
                      Refunds are done in M-Pesa itself.
                    </p>
                  </div>

                  <div className="pk_panel">
                    <div className="flex flex-sb" style={{ flexWrap: "wrap", gap: 10, alignItems: "center" }}>
                      <h3>Bracket and results</h3>
                      <button
                        className="pk_btn small"
                        onClick={() => {
                          if (detail.matches.length && !window.confirm("Make a new bracket? Results entered so far will be cleared.")) return;
                          act(() => admin.generateBracket(t.id), "Bracket made from the approved teams.");
                        }}
                      >
                        {detail.matches.length ? "Redraw bracket" : "Close registration and draw bracket"}
                      </button>
                    </div>
                    <p className="pk_muted pk_small">Enter scores if you like, then pick the winner. Winners move on automatically.</p>
                    <Bracket
                      matches={detail.matches}
                      teams={detail.teams}
                      onReport={(matchId, winnerId, a, b) => act(() => admin.reportResult(matchId, winnerId, a, b), "Result saved.")}
                    />
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
