// Single-elimination bracket helpers, shared by demo and server modes.

export function nextPow2(n) {
  let p = 2;
  while (p < n) p *= 2;
  return p;
}

export function roundName(round, totalRounds) {
  const fromEnd = totalRounds - round;
  if (fromEnd === 0) return "Final";
  if (fromEnd === 1) return "Semi-finals";
  if (fromEnd === 2) return "Quarter-finals";
  return `Round ${round}`;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Builds every match of the bracket up front. Teams are registration ids.
// Byes (empty slots) advance the other team automatically.
export function buildBracket(tournamentId, teamIds, makeId, { random = true } = {}) {
  const size = nextPow2(Math.max(teamIds.length, 2));
  const rounds = Math.log2(size);
  const seeded = random ? shuffle(teamIds) : [...teamIds];
  // Spread byes so two byes never meet: place teams in even slots first.
  const slots = new Array(size).fill(null);
  let k = 0;
  for (let i = 0; i < size && k < seeded.length; i += 2) slots[i] = seeded[k++];
  for (let i = 1; i < size && k < seeded.length; i += 2) slots[i] = seeded[k++];

  const matches = [];
  for (let r = 1; r <= rounds; r++) {
    const count = size / 2 ** r;
    for (let s = 0; s < count; s++) {
      matches.push({
        id: makeId(),
        tournament_id: tournamentId,
        round: r,
        slot: s,
        team_a: r === 1 ? slots[s * 2] : null,
        team_b: r === 1 ? slots[s * 2 + 1] : null,
        score_a: null,
        score_b: null,
        winner: null,
      });
    }
  }
  // Auto-advance byes in round 1.
  for (const m of matches.filter((x) => x.round === 1)) {
    if (m.team_a && !m.team_b) setWinner(matches, m, m.team_a);
    else if (!m.team_a && m.team_b) setWinner(matches, m, m.team_b);
  }
  return matches;
}

// Sets the winner of a match in an in-memory list and moves them on.
// Returns the list of matches that changed.
export function setWinner(matches, match, winnerId, scores = {}) {
  const changed = [];
  match.winner = winnerId;
  if (scores.score_a !== undefined) match.score_a = scores.score_a;
  if (scores.score_b !== undefined) match.score_b = scores.score_b;
  changed.push(match);
  const next = matches.find(
    (x) => x.tournament_id === match.tournament_id && x.round === match.round + 1 && x.slot === Math.floor(match.slot / 2)
  );
  if (next) {
    if (match.slot % 2 === 0) next.team_a = winnerId;
    else next.team_b = winnerId;
    changed.push(next);
    // If the result changed, any later result built on the old winner is void.
    if (next.winner && next.winner !== next.team_a && next.winner !== next.team_b) voidFrom(matches, next, changed);
  }
  return changed;
}

// Clears a match's result and takes its old winner out of every later round.
function voidFrom(matches, match, changed) {
  const old = match.winner;
  match.winner = null;
  match.score_a = null;
  match.score_b = null;
  const next = matches.find(
    (x) => x.tournament_id === match.tournament_id && x.round === match.round + 1 && x.slot === Math.floor(match.slot / 2)
  );
  if (!next) return;
  const side = match.slot % 2 === 0 ? "team_a" : "team_b";
  if (next[side] === old) next[side] = null;
  if (!changed.includes(next)) changed.push(next);
  if (next.winner) voidFrom(matches, next, changed);
}

export function champion(matches) {
  if (!matches.length) return null;
  const final = matches.reduce((a, b) => (b.round > a.round ? b : a));
  return final.winner || null;
}
