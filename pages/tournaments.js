import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import ModeBanner from "@/components/ModeBanner";
import TournamentCard from "@/components/TournamentCard";
import { listTournaments } from "@/lib/api";
import { GAMES } from "@/lib/core";

export default function Tournaments() {
  const router = useRouter();
  const game = typeof router.query.game === "string" ? router.query.game : "all";
  const view = router.query.view === "past" ? "past" : "upcoming";
  const [list, setList] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    listTournaments().then(setList).catch((e) => setError(e.message));
  }, []);

  const go = (q) => {
    const next = { game, view, ...q };
    const params = new URLSearchParams();
    if (next.game !== "all") params.set("game", next.game);
    if (next.view === "past") params.set("view", "past");
    const qs = params.toString();
    router.replace(`/tournaments/${qs ? "?" + qs : ""}`, undefined, { shallow: true });
  };

  const shown = (list || [])
    .filter((t) => game === "all" || t.game === game)
    .filter((t) => (view === "past" ? t.status === "finished" : t.status !== "finished"));
  if (view === "past") shown.reverse();

  return (
    <>
      <Head>
        <title>Tournaments | Play KE</title>
      </Head>
      <div className="pk_page">
        <div className="container">
          <ModeBanner />
          <div className="subtitle">{view === "past" ? "Archive" : "Book your slot"}</div>
          <h2 className="title mt-15" style={{ fontSize: "clamp(32px, 6vw, 44px)" }}>
            {view === "past" ? "Past tournaments" : "Tournaments"}
          </h2>
          <div className="pk_tabs mt-1">
            <button className={`pk_chip ${view === "upcoming" ? "active" : ""}`} onClick={() => go({ view: "upcoming" })}>
              Upcoming and live
            </button>
            <button className={`pk_chip ${view === "past" ? "active" : ""}`} onClick={() => go({ view: "past" })}>
              Past results
            </button>
          </div>
          <div className="pk_filters" style={{ marginTop: 0 }}>
            {["all", ...Object.keys(GAMES)].map((g) => (
              <button key={g} className={`pk_chip ${game === g ? "active" : ""}`} onClick={() => go({ game: g })}>
                {g === "all" ? "All games" : GAMES[g].name}
              </button>
            ))}
          </div>
          {error && <p className="pk_error">{error}</p>}
          {!list && !error && <p className="pk_muted">Loading tournaments…</p>}
          {list && !shown.length && <p className="pk_muted">Nothing here yet. Check back soon.</p>}
          <div className="pk_grid">
            {shown.map((t) => (
              <TournamentCard key={t.id} t={t} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
