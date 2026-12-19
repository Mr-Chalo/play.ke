import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatDate, getDashboard, myBookings } from "@/lib/api";
import { champion } from "@/lib/bracket";
import { GAMES, STATUS_LABEL } from "@/lib/core";
import { clearProfile, loadProfile, saveProfile } from "@/lib/profile";

const EMPTY = { name: "", ign: "", uid: "", phone: "", email: "", game: "pubg", shot: "" };

// Shrinks a screenshot so it fits in the browser's storage.
function shrink(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 480 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL("image/jpeg", 0.8));
      URL.revokeObjectURL(img.src);
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

export default function Profile() {
  const [p, setP] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(false);
  const [history, setHistory] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const saved = loadProfile();
    setP(saved);
    setForm(saved || EMPTY);
    setEditing(!saved);
    Promise.all(myBookings().map((id) => getDashboard(id).catch(() => null))).then((rows) => setHistory(rows.filter(Boolean)));
  }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setMsg("Please add your name.");
    saveProfile(form);
    setP(form);
    setEditing(false);
    setMsg("Profile saved.");
  };

  const pickShot = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setForm({ ...form, shot: await shrink(file) });
    } catch (x) {
      setMsg("That picture couldn't be read. Try a PNG or JPG.");
    }
  };

  const wins = (history || []).filter((h) => {
    const c = champion(h.matches || []);
    return c && c === h.registration.id;
  });

  return (
    <>
      <Head>
        <title>My profile | Play KE</title>
      </Head>
      <div className="pk_page">
        <div className="container">
          <div className="subtitle">Player</div>
          <h2 className="title mt-15" style={{ fontSize: "clamp(32px, 6vw, 44px)" }}>
            {p ? "My profile" : "Create your player profile"}
          </h2>
          <p className="pk_muted pk_small">Your profile is saved on this device and fills in your booking form. Player accounts with a password come with the database step.</p>
          {msg && <p className="pk_ok">{msg}</p>}

          <div className="pk_two mt-2">
            <div>
              {editing ? (
                <form className="pk_form pk_panel" onSubmit={save}>
                  <label htmlFor="name">Your name</label>
                  <input id="name" value={form.name} onChange={set("name")} required autoComplete="name" />
                  <div className="pk_row">
                    <div>
                      <label htmlFor="ign">In-game name</label>
                      <input id="ign" value={form.ign} onChange={set("ign")} />
                    </div>
                    <div>
                      <label htmlFor="uid">Game UID</label>
                      <input id="uid" value={form.uid} onChange={set("uid")} inputMode="numeric" />
                    </div>
                  </div>
                  <div className="pk_row">
                    <div>
                      <label htmlFor="phone">M-Pesa phone</label>
                      <input id="phone" value={form.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" />
                    </div>
                    <div>
                      <label htmlFor="email">Email</label>
                      <input id="email" type="email" value={form.email} onChange={set("email")} autoComplete="email" />
                    </div>
                  </div>
                  <label htmlFor="game">Main game</label>
                  <select id="game" value={form.game} onChange={set("game")}>
                    {Object.entries(GAMES).map(([k, g]) => (
                      <option key={k} value={k}>
                        {g.name}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="shot">Profile screenshot (from your game profile)</label>
                  <input id="shot" type="file" accept="image/*" onChange={pickShot} />
                  {form.shot && <img src={form.shot} alt="Profile screenshot" className="pk_avatar mt-1" style={{ width: 160, height: "auto" }} />}
                  <div className="flex gap-1 mt-2">
                    <button className="pk_btn">Save profile</button>
                    {p && (
                      <button type="button" className="pk_btn ghost" onClick={() => setEditing(false)}>
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              ) : (
                p && (
                  <div className="pk_panel">
                    <div className="flex gap-1" style={{ alignItems: "center" }}>
                      {p.shot ? <img src={p.shot} alt="" className="pk_avatar" /> : <div className="pk_avatar" />}
                      <div>
                        <h3 style={{ marginBottom: 2 }}>{p.name}</h3>
                        <div className="pk_muted pk_small">
                          {p.ign || "No in-game name"} · UID {p.uid || "not set"} · {GAMES[p.game]?.name}
                        </div>
                      </div>
                    </div>
                    <div className="pk_stats">
                      <div className="pk_stat">
                        <small>Tournaments</small>
                        <b>{history ? history.length : "…"}</b>
                      </div>
                      <div className="pk_stat">
                        <small>Titles</small>
                        <b>{wins.length}</b>
                      </div>
                    </div>
                    <div className="flex gap-1 mt-2">
                      <button className="pk_btn small" onClick={() => setEditing(true)}>
                        Edit profile
                      </button>
                      <button
                        className="pk_btn small ghost"
                        onClick={() => {
                          if (!window.confirm("Remove your profile from this device?")) return;
                          clearProfile();
                          setP(null);
                          setForm(EMPTY);
                          setEditing(true);
                        }}
                      >
                        Remove from this device
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
            <div className="pk_panel">
              <h3>My tournaments</h3>
              {!history && <p className="pk_muted">Loading…</p>}
              {history && !history.length && (
                <p className="pk_muted">
                  No bookings on this device yet. <Link href="/tournaments/">Find a tournament</Link>.
                </p>
              )}
              <ul className="pk_teams">
                {(history || []).map((h) => (
                  <li key={h.registration.id}>
                    <span>
                      <Link href={`/dashboard/?booking=${h.registration.id}`}>{h.tournament.title}</Link>
                      <br />
                      <span className="pk_muted pk_small">
                        {h.registration.team_name} · {formatDate(h.tournament.starts_at)}
                      </span>
                    </span>
                    <span className={`pk_tag ${h.registration.status}`}>
                      {champion(h.matches || []) === h.registration.id ? "Champion" : STATUS_LABEL[h.registration.status]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
