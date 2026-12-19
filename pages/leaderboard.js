import Head from "next/head";
import { useEffect, useState } from "react";
import { leaderboard } from "@/lib/api";
import { GAMES } from "@/lib/core";

export default function Leaderboard() {
  const [rows, setRows] = useState(null);
  const [game, setGame] = useState("all");
  useEffect(() => {
    leaderboard().then(setRows).catch(() => setRows([]));
  }, []);
  const shown = (rows || []).filter((r) => game === "all" || r.games.includes(game));
  return (
    <>
      <Head>
        <title>Leaderboard | Play KE</title>
      </Head>
      <div className="pk_page">
        <div className="container">
          <div className="subtitle">Rankings</div>
          <h2 className="title mt-15" style={{ fontSize: "clamp(32px, 6vw, 44px)" }}>
            Leaderboard
          </h2>
          <p className="pk_muted">Teams ranked by titles won, then match wins, across every Play KE tournament.</p>
          <div className="pk_filters">
            {["all", ...Object.keys(GAMES)].map((g) => (
              <button key={g} className={`pk_chip ${game === g ? "active" : ""}`} onClick={() => setGame(g)}>
                {g === "all" ? "All games" : GAMES[g].name}
              </button>
            ))}
          </div>
          <div className="pk_panel">
            {!rows && <p className="pk_muted">Loading…</p>}
            {rows && !shown.length && <p className="pk_muted">No results yet for this game.</p>}
            {shown.length > 0 && (
              <div className="pk_table_wrap">
                <table className="pk_table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Team</th>
                      <th>Titles</th>
                      <th>Wins</th>
                      <th>Losses</th>
                      <th>Events</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((r, i) => (
                      <tr key={r.team}>
                        <td>{i + 1}</td>
                        <td>
                          <b>{r.team}</b>
                        </td>
                        <td>{r.titles ? `🏆 ${r.titles}` : 0}</td>
                        <td>{r.wins}</td>
                        <td>{r.losses}</td>
                        <td>{r.tournaments}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
