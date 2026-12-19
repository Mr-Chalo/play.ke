import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatDate, formatKsh, listPosts, listTournaments } from "@/lib/api";
import { GAMES } from "@/lib/core";
import { SITE } from "@/lib/site";
import TournamentCard from "@/components/TournamentCard";
import HeroSlider from "@/components/HeroSlider";

const FAQ = [
  ["How do I join a tournament?", "Open Tournaments, pick one that is open, fill in your name, game UID, M-Pesa number and team name, then approve the M-Pesa prompt on your phone."],
  ["What happens after I pay?", "Your booking shows Pending approval while the organisers check your details. Once approved you get a confirmation, and your tournament dashboard shows the room ID and password before the first match."],
  ["Can I pay by card or PayPal?", "M-Pesa is the way to pay for now. Card and PayPal are planned."],
  ["What if I can't play after paying?", "Contact the organisers before registration closes and we'll sort out your entry fee."],
  ["How are winners paid?", "Prizes are sent by M-Pesa to the team captain's number after the final."],
];

export default function Home() {
  const [list, setList] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    listTournaments().then(setList).catch(() => setList([]));
    listPosts().then((p) => setPosts(p.slice(0, 3))).catch(() => {});
  }, []);

  const upcoming = (list || []).filter((t) => t.status !== "finished").slice(0, 3);
  const prizes = (list || []).filter((t) => t.status !== "finished").reduce((s, t) => s + Number(t.prize_pool || 0), 0);
  const open = (list || []).filter((t) => t.status === "open").length;
  const biggest = [...(list || [])].filter((t) => t.status !== "finished").sort((a, b) => b.prize_pool - a.prize_pool)[0];

  return (
    <>
      <Head>
        <title>Play KE | {SITE.tagline}</title>
        <meta name="description" content="Book PUBG Mobile, Free Fire, CODM and Blood Strike tournaments in Kenya and pay entry by M-Pesa." />
      </Head>

      <HeroSlider tournaments={list} />

      <section className="pk_home_intro">
        <div className="container">
          <div className="subtitle">Esports in Kenya</div>
          <h2>
            Kenya&apos;s No.1 <span>Esports Tournament</span> Platform
          </h2>
          <p>PUBG Mobile, Free Fire, Call of Duty and Blood Strike tournaments. Book your slot, pay entry by M-Pesa and play for real prizes.</p>
          <div className="pk_ctas">
            <Link href="/tournaments/" className="pk_btn">
              Join tournament
            </Link>
            <Link href="/news/" className="pk_btn ghost">
              Read blogs
            </Link>
            <Link href="/tournaments/?view=past" className="pk_btn ghost">
              View past events
            </Link>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="pk_home_stats">
          <div>
            <b>{list ? formatKsh(prizes) : "…"}</b>
            <span>in prizes up for grabs</span>
          </div>
          <div>
            <b>{list ? open : "…"}</b>
            <span>tournaments open now</span>
          </div>
          <div>
            <b>4</b>
            <span>games: PUBG, Free Fire, CODM, Blood Strike</span>
          </div>
          <div>
            <b>M-Pesa</b>
            <span>pay entry from your phone</span>
          </div>
        </div>

        <section className="pk_section">
          <div className="pk_section_head">
            <div>
              <div className="subtitle">Book your slot</div>
              <h2>Upcoming tournaments</h2>
            </div>
            <Link href="/tournaments/" className="pk_btn ghost small">
              See all
            </Link>
          </div>
          {!list && <p className="pk_muted">Loading tournaments…</p>}
          <div className="pk_grid">
            {upcoming.map((t) => (
              <TournamentCard key={t.id} t={t} />
            ))}
          </div>
        </section>

        <section className="pk_section">
          <div className="pk_section_head">
            <div>
              <div className="subtitle">How it works</div>
              <h2>From sign-up to the final</h2>
            </div>
          </div>
          <div className="pk_steps">
            {[
              ["Pick a tournament", "Choose your game and a date that works for your squad."],
              ["Book and pay", "Enter your game UID and pay the entry fee by M-Pesa in seconds."],
              ["Get approved", "The organisers check your details and confirm your slot."],
              ["Play", "Your dashboard shows the room ID, password and your place in the bracket."],
            ].map(([h, p], i) => (
              <div className="pk_step" key={h}>
                <b>0{i + 1}</b>
                <h4>{h}</h4>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {biggest && (
        <section className="pk_prize_band">
          <div className="container">
            <div className="subtitle">Biggest prize pool</div>
            <h2>{formatKsh(biggest.prize_pool)}</h2>
            <p style={{ color: "#fff" }}>
              {biggest.title} · {formatDate(biggest.starts_at)}
            </p>
            <Link href={`/tournament/?id=${biggest.id}`} className="pk_btn mt-1">
              View tournament
            </Link>
          </div>
        </section>
      )}

      <div className="container">
        {posts.length > 0 && (
          <section className="pk_section">
            <div className="pk_section_head">
              <div>
                <div className="subtitle">Latest</div>
                <h2>News and blogs</h2>
              </div>
              <Link href="/news/" className="pk_btn ghost small">
                All posts
              </Link>
            </div>
            <div className="pk_grid">
              {posts.map((p) => (
                <Link key={p.id} href={`/news/post/?id=${p.id}`} className="pk_post_card">
                  <span className="pk_kicker">
                    {p.category === "blog" ? "Blog" : "News"}
                    {p.game ? ` · ${GAMES[p.game]?.name}` : ""}
                  </span>
                  <h3>{p.title}</h3>
                  <span className="pk_muted pk_small">{p.excerpt}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="pk_section">
          <div className="pk_section_head">
            <div>
              <div className="subtitle">Partners</div>
              <h2>Featured sponsors</h2>
            </div>
            <Link href="/sponsors/" className="pk_btn ghost small">
              Become a sponsor
            </Link>
          </div>
          <div className="pk_sponsor_strip">
            {[1, 2, 3, 4].map((i) => (
              <div className="pk_sponsor_slot" key={i}>
                Your brand here
              </div>
            ))}
          </div>
        </section>

        <section className="pk_section pk_faq">
          <div className="pk_section_head">
            <div>
              <div className="subtitle">Questions</div>
              <h2>Before you book</h2>
            </div>
          </div>
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </div>
    </>
  );
}
