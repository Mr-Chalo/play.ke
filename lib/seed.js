// Sample data for the demo. Team names, numbers and posts are made up.
import { buildBracket, setWinner } from "./bracket";

const teamsFor = (tid, names, fee, status = "approved") =>
  names.map((n, i) => ({
    id: `${tid}-team-${i + 1}`,
    tournament_id: tid,
    team_name: n,
    player_name: "Sample captain",
    phone: `2547000000${String(i + 10).padStart(2, "0")}`,
    game_uid: `${5100230 + i * 7}`,
    email: "",
    status,
    amount: fee,
    payment_method: "mpesa",
    checkout_request_id: null,
    mpesa_receipt: `DEMO${tid.slice(0, 3).toUpperCase()}${i}`,
    created_at: new Date(Date.UTC(2026, 10, 1 + i)).toISOString(),
    paid_at: new Date(Date.UTC(2026, 10, 1 + i)).toISOString(),
  }));

function playOut(matches, picks) {
  // picks: per round, list of "a"/"b" winners in slot order
  picks.forEach((roundPicks, r) => {
    const list = matches.filter((m) => m.round === r + 1);
    roundPicks.forEach((p, i) => {
      const m = list[i];
      if (!m || !p) return;
      const [side, sa, sb] = p;
      setWinner(matches, m, side === "a" ? m.team_a : m.team_b, { score_a: sa, score_b: sb });
    });
  });
}

export function seedData() {
  const tournaments = [
    {
      id: "pubg-squad-showdown",
      title: "PUBG Mobile Squad Showdown",
      game: "pubg",
      format: "Squads (4 players)",
      starts_at: "2027-01-16T14:00:00+03:00",
      entry_fee: 500,
      slots: 8,
      prize_pool: 20000,
      prize_breakdown: "1st: Ksh 12,000\n2nd: Ksh 5,000\n3rd: Ksh 3,000",
      schedule: "2:00 PM check-in\n2:30 PM quarter-finals\n4:00 PM semi-finals\n5:30 PM final",
      description: "Eight squads, single elimination, best of three on Erangel and Miramar.",
      room_id: "48213077",
      room_password: "kenya27",
      status: "open",
      created_at: "2026-12-01T00:00:00Z",
    },
    {
      id: "freefire-clash-cup",
      title: "Free Fire Clash Squad Cup",
      game: "freefire",
      format: "Clash Squad 4v4",
      starts_at: "2027-01-09T15:00:00+03:00",
      entry_fee: 300,
      slots: 8,
      prize_pool: 10000,
      prize_breakdown: "1st: Ksh 6,000\n2nd: Ksh 3,000\n3rd: Ksh 1,000",
      schedule: "3:00 PM round one\n4:00 PM semi-finals\n5:00 PM final",
      description: "Clash Squad mode, first to four rounds. This one is under way, so you can see a live bracket.",
      room_id: "77120934",
      room_password: "ffcup9",
      status: "in_progress",
      created_at: "2026-12-01T00:00:00Z",
    },
    {
      id: "codm-duel-night",
      title: "CODM 1v1 Duel Night",
      game: "codm",
      format: "1v1",
      starts_at: "2027-01-23T19:00:00+03:00",
      entry_fee: 200,
      slots: 16,
      prize_pool: 8000,
      prize_breakdown: "1st: Ksh 5,000\n2nd: Ksh 2,000\n3rd: Ksh 1,000",
      schedule: "7:00 PM check-in\n7:30 PM first duels\n10:00 PM final",
      description: "Sixteen players, one night, Gunfight 1v1. Bring your best loadout.",
      room_id: "",
      room_password: "",
      status: "open",
      created_at: "2026-12-01T00:00:00Z",
    },
    {
      id: "bloodstrike-squad-cup",
      title: "Blood Strike Squad Cup",
      game: "bloodstrike",
      format: "Squads (4 players)",
      starts_at: "2027-01-30T14:00:00+03:00",
      entry_fee: 400,
      slots: 8,
      prize_pool: 15000,
      prize_breakdown: "1st: Ksh 9,000\n2nd: Ksh 4,000\n3rd: Ksh 2,000",
      schedule: "2:00 PM check-in\n2:30 PM first round",
      description: "The first Blood Strike cup on Play KE. Registration just opened.",
      room_id: "",
      room_password: "",
      status: "open",
      created_at: "2026-12-01T00:00:00Z",
    },
    {
      id: "pubg-december-cup",
      title: "PUBG Mobile December Cup",
      game: "pubg",
      format: "Squads (4 players)",
      starts_at: "2026-12-05T14:00:00+03:00",
      entry_fee: 400,
      slots: 4,
      prize_pool: 8000,
      prize_breakdown: "1st: Ksh 5,000\n2nd: Ksh 2,000\n3rd: Ksh 1,000",
      schedule: "",
      description: "Our first cup of the season. Results are in.",
      room_id: "",
      room_password: "",
      status: "finished",
      created_at: "2026-11-01T00:00:00Z",
    },
  ];

  const registrations = [
    ...teamsFor("pubg-squad-showdown", ["Nairobi Ninjas", "Kisumu Kings", "Mombasa Sharks", "Eldoret Eagles"], 500),
    ...teamsFor("pubg-squad-showdown", ["Nakuru Nomads"], 500, "pending_approval").map((r) => ({ ...r, id: r.id + "-p" })),
    ...teamsFor(
      "freefire-clash-cup",
      ["Thika Titans", "Machakos Mambas", "Nyeri Wolves", "Kitale Lions", "Embu Hawks", "Kericho Storm", "Malindi Waves", "Garissa Falcons"],
      300
    ),
    ...teamsFor("codm-duel-night", ["Kamau_TTV", "Wanjiku.exe", "OtienoSnipes"], 200),
    ...teamsFor("pubg-december-cup", ["Nairobi Ninjas", "Thika Titans", "Kisumu Kings", "Mombasa Sharks"], 400),
  ];

  let n = 0;
  const idGen = () => `seed-match-${++n}`;
  const ff = buildBracket("freefire-clash-cup", registrations.filter((r) => r.tournament_id === "freefire-clash-cup").map((r) => r.id), idGen, { random: false });
  playOut(ff, [[["a", 4, 2], ["b", 3, 4], ["a", 4, 1]]]);
  const dec = buildBracket("pubg-december-cup", registrations.filter((r) => r.tournament_id === "pubg-december-cup").map((r) => r.id), idGen, { random: false });
  playOut(dec, [[["a", 2, 1], ["b", 0, 2]], [["a", 2, 1]]]);

  const posts = [
    {
      id: "post-how-to-book",
      title: "How to book a Play KE tournament in under a minute",
      category: "blog",
      game: "",
      excerpt: "Pick a tournament, enter your game UID, pay by M-Pesa and wait for approval. Here is the whole flow.",
      body:
        "Booking a slot takes four steps.\n\n1. Open Tournaments and pick the game you play.\n2. Fill in your name, your game UID, your M-Pesa number and your team name if you play squads.\n3. Approve the M-Pesa prompt on your phone. Your booking moves to Pending approval.\n4. The organisers check your details and approve you. You get a confirmation, and your tournament dashboard shows the room ID and password before the first match.\n\nKeep the dashboard link safe: it is your ticket.",
      published_at: "2026-12-10T09:00:00+03:00",
    },
    {
      id: "post-pubg-tips",
      title: "Five habits that win squad matches in PUBG Mobile",
      category: "blog",
      game: "pubg",
      excerpt: "Most squad fights are lost before the first shot. These five habits fix that.",
      body:
        "1. Call your landing spot before the plane, and stick to it.\n2. Share loot by role: one player carries the smokes, one the medkits.\n3. Rotate early. The edge of the zone is safer than the middle late in the game.\n4. Trade kills: never peek alone.\n5. Review one replay after every tournament and agree one thing to change.",
      published_at: "2026-12-12T09:00:00+03:00",
    },
    {
      id: "post-ff-cup-live",
      title: "Free Fire Clash Squad Cup bracket is live",
      category: "news",
      game: "freefire",
      excerpt: "Eight squads, first to four rounds. Follow every result on the bracket page.",
      body: "The Free Fire Clash Squad Cup is under way. Round one results are already on the bracket, and the final starts at 5 PM. Good luck to every squad.",
      published_at: "2026-12-15T09:00:00+03:00",
    },
    {
      id: "post-bloodstrike-open",
      title: "Registration is open for the first Blood Strike Squad Cup",
      category: "news",
      game: "bloodstrike",
      excerpt: "Eight slots, Ksh 15,000 in prizes, January 30.",
      body: "Blood Strike joins Play KE. The first Squad Cup runs on Saturday, January 30, with eight squads and Ksh 15,000 in prizes. Book your slot from the Tournaments page.",
      published_at: "2026-12-17T09:00:00+03:00",
    },
  ];

  return { tournaments, registrations, matches: [...ff, ...dec], posts, outbox: [], messages: [] };
}
