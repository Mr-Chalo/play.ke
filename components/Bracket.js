import { useState } from "react";
import { roundName, champion } from "@/lib/bracket";

function Slot({ name, score, state }) {
  return (
    <div className={`pk_slot ${state}`}>
      <span>{name ? name : <span className="tbd">TBD</span>}</span>
      <span className="pk_score">{score ?? ""}</span>
    </div>
  );
}

function AdminControls({ match, names, onReport }) {
  const [a, setA] = useState(match.score_a ?? "");
  const [b, setB] = useState(match.score_b ?? "");
  const [busy, setBusy] = useState(false);
  if (!match.team_a || !match.team_b) return null;
  const pick = async (winner) => {
    setBusy(true);
    try {
      await onReport(match.id, winner, a, b);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="pk_match_admin">
      <input aria-label={`${names[match.team_a]} score`} value={a} onChange={(e) => setA(e.target.value)} inputMode="numeric" />
      <input aria-label={`${names[match.team_b]} score`} value={b} onChange={(e) => setB(e.target.value)} inputMode="numeric" />
      <button className="pk_btn small" disabled={busy} onClick={() => pick(match.team_a)} title={`${names[match.team_a]} won`}>
        Top won
      </button>
      <button className="pk_btn small" disabled={busy} onClick={() => pick(match.team_b)} title={`${names[match.team_b]} won`}>
        Bottom won
      </button>
    </div>
  );
}

export default function Bracket({ matches, teams, onReport, hideChampion }) {
  if (!matches || !matches.length) return <p className="pk_muted">The bracket appears here once registration closes and the draw is made.</p>;
  const names = Object.fromEntries(teams.map((t) => [t.id, t.team_name]));
  const totalRounds = Math.max(...matches.map((m) => m.round));
  const rounds = Array.from({ length: totalRounds }, (_, i) => matches.filter((m) => m.round === i + 1));
  const champ = champion(matches);
  const state = (m, side) => {
    if (!m.winner) return "";
    return m.winner === m[side] ? "win" : "lose";
  };
  return (
    <>
      <div className="pk_bracket">
        {rounds.map((list, i) => (
          <div className="pk_round" key={i}>
            <h4>{roundName(i + 1, totalRounds)}</h4>
            <div className="pk_round_matches">
            {list.map((m) => (
              <div className="pk_match" key={m.id}>
                <Slot name={names[m.team_a]} score={m.score_a} state={state(m, "team_a")} />
                <Slot name={names[m.team_b]} score={m.score_b} state={state(m, "team_b")} />
                {onReport && <AdminControls match={m} names={names} onReport={onReport} key={`${m.team_a}-${m.team_b}`} />}
              </div>
            ))}
            </div>
          </div>
        ))}
      </div>
      {champ && !hideChampion && <div className="pk_champion">🏆 Champion: {names[champ]}</div>}
    </>
  );
}
