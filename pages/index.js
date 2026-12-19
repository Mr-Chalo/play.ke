import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import HeroSlider from "@/components/HeroSlider";
import InstallButton from "@/components/InstallButton";
import { formatKsh, getTournament, listTournaments } from "@/lib/api";
import { GAMES } from "@/lib/core";

// Game Collection cards use the same cover pictures as the original site.
const COVERS = {
  codm: "https://upload.wikimedia.org/wikipedia/en/1/18/Call_of_Duty_WWII_Cover_Art.jpg",
  freefire: "https://m.media-amazon.com/images/M/MV5BM2U5ZTIxMzUtMmQ5MC00YTdhLThjOWYtODUzNDQ0MThmMmQ4XkEyXkFqcGdeQXVyNzg5OTk2OA@@._V1_.jpg",
  pubg: "https://images.g2a.com/newlayout/323x433/1x1x0/74e66c9db9fc/5f60934346177c244b47c552",
  bloodstrike: "/images/covers/bloodstrike.jpg",
};

const FAQ = [
  ["How do I join a tournament?", "Open Tournaments, pick one that is open, fill in your name, game UID, M-Pesa number and team name, then approve the M-Pesa prompt on your phone."],
  ["What happens after I pay?", "Your booking shows Pending approval while the organisers check your details. Once you're approved, you get a confirmation and your dashboard shows the room ID and password before the first match."],
  ["Which games can I play?", "PUBG Mobile, Free Fire, Call of Duty Mobile and Blood Strike. More games come as the community grows."],
  ["Can I pay by card or PayPal?", "M-Pesa is the way to pay for now. Card and PayPal are planned."],
  ["What if I can't play after paying?", "Contact the organisers before registration closes and we'll sort out your entry fee."],
  ["How are winners paid?", "Prizes are sent by M-Pesa to the team captain's number after the final."],
];

function nicePrizes(text) {
  return String(text || "")
    .split("\n")
    .map((l) => l.split(":"))
    .filter((p) => p.length > 1)
    .map(([place, ...v]) => ({ place: place.trim(), value: v.join(":").trim() }));
}

export default function Home() {
  const [list, setList] = useState(null);
  const [matches, setMatches] = useState([]);
  const [activeSection, setActiveSection] = useState(null);

  // Swap any Game Collection cover that failed to load (before the page woke up) for the game's own logo.
  useEffect(() => {
    document.querySelectorAll(".gallery-item img").forEach((img) => {
      if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event("error"));
    });
  }, []);

  useEffect(() => {
    listTournaments()
      .then(async (l) => {
        setList(l);
        // Next matches: from live brackets, the ones with both teams known and no result yet.
        const live = l.filter((t) => t.status === "in_progress");
        const views = await Promise.all(live.map((t) => getTournament(t.id)));
        const rows = [];
        for (const v of views) {
          if (!v) continue;
          const names = Object.fromEntries(v.teams.map((x) => [x.id, x.team_name]));
          for (const m of v.matches) if (m.team_a && m.team_b && !m.winner) rows.push({ ...m, a: names[m.team_a], b: names[m.team_b], t: v.tournament });
        }
        setMatches(rows.slice(0, 3));
      })
      .catch(() => setList([]));
  }, []);

  const open = (list || []).filter((t) => t.status !== "finished");
  const fromFee = (game) => {
    const fees = open.filter((t) => t.game === game && t.status === "open").map((t) => t.entry_fee);
    return fees.length ? Math.min(...fees) : null;
  };
  const big = [...open].sort((a, b) => b.prize_pool - a.prize_pool)[0];
  const prizes = big ? nicePrizes(big.prize_breakdown) : [];
  const upcomingFill = matches.length ? [] : open.filter((t) => t.status === "open").slice(0, 3);

  return (
    <>
      <Head>
        <title>Play KE | Kenya&apos;s No.1 Esports Tournament Platform</title>
        <meta name="description" content="Book PUBG Mobile, Free Fire, CODM and Blood Strike tournaments in Kenya and pay entry by M-Pesa." />
      </Head>

      <HeroSlider tournaments={list} />

      <section className="premiumserver">
        <div className="container">
          <div className="flex flex-wrap">
            <div className="w-100" data-aos="fade-right">
              <div className="subtitle mtb-1">Kenya&apos;s No.1 esports tournament platform</div>
              <h2 className="title mb-1">Why players choose Play KE</h2>
            </div>
            <div className="w-100 flex mt-1 p_de_cont">
              {[
                ["/images/icons/1.png", "Super Quick Booking", "Pick a tournament, enter your game UID and pay by M-Pesa. Your slot is booked in under a minute."],
                ["/images/icons/2.png", "Approved Player Badge", "Every team is checked by the organisers, and approved teams carry a badge on the bracket."],
                ["/images/icons/3.png", "Secure M-Pesa Payments", "Payments are confirmed with Safaricom before a slot is held. No cash, no screenshots."],
                ["/images/icons/4.png", "Fast Support System", "Questions about a match or a payment? Reach the organisers on WhatsApp or the contact form."],
              ].map(([icon, h, p], i) => (
                <div className="p_details" data-aos={i % 2 ? "fade-down" : "fade-up"} key={h}>
                  <div>
                    <img src={icon} className="mb20" alt="" />
                    <h4>{h}</h4>
                    <p>{p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="startgame">
        <div className="container p-relative">
          <div className="flex p-relative">
            <div className="wh-100 p-relative">
              <div className="p-relative wh-100" data-aos="zoom-out-up">
                <div className="flex game_bg">
                  <div className="w-50">
                    <div className="subtitle mb-1">Start your game</div>
                    <h2 className="title">Unlock Your Gaming Full Potential</h2>
                    <p className="mb-15">
                      Think you&apos;re the best in your group? Book a 1v1 duel night, pay your entry by M-Pesa and settle it on the bracket.
                    </p>
                    <Link className="btn_2" href="/tournaments/?game=codm">
                      Book a 1 v 1
                    </Link>
                  </div>
                  <img src="/images/misc/avatar.webp" className="s_img2" alt="" data-aos="zoom-out" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="s-locations">
        <div className="container">
          <div className="flex gap-1">
            <div className="w-50" data-aos="fade-right">
              <img src="/images/slider/2.webp" className="img-fluid mb-sm-30 pk_rounded" alt="" />
            </div>
            <div className="w-50 gap-1" data-aos="fade-left">
              <div className="subtitle mb-1">How it works</div>
              <h2 className="title">
                <span className="text-gradient">4</span> steps from sign-up to the final.
              </h2>
              <p className="mt-1">Everything happens on your phone: booking, payment, approval and the room details for your match.</p>
              <ul className="de-server mt-1">
                <li>1. Pick a tournament</li>
                <li>2. Pay entry by M-Pesa</li>
                <li>3. Get approved</li>
                <li>4. Get the room ID and play</li>
                <li>
                  <Link href="/tournaments/">View all tournaments</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section upcoming" aria-labelledby="upcoming-label" id="tournament">
        <div className="de-gradient-edge-top"></div>
        <div className="de-gradient-edge-bottom"></div>
        <div className="container">
          <div className="upcoming_cards_sec">
            <p className="section-subtitle" data-aos="fade-up" id="upcoming-label">
              Upcoming Matches
            </p>
            <h2 className="section-title" data-aos="fade-up">
              Play KE <br /> Live <span>Tournaments</span>
            </h2>
            <p className="section-text">The next matches on our live brackets. Results update as soon as the organisers enter them.</p>

            <ol className="upcoming-list">
              {matches.map((m, i) => (
                <li className="upcoming-item" key={m.id}>
                  <div className="upcoming-card left has-before revealed" data-aos="fade-right">
                    <img src={`/images/team-logo-${(i * 2) % 6 + 1}.png`} width="86" height="81" loading="lazy" alt="" className="card-banner" />
                    <h3 className="card-title">{m.a}</h3>
                    <div className="card-meta">{GAMES[m.t.game]?.name}</div>
                  </div>
                  <div className="upcoming-time revealed" data-aos="fade-up">
                    <time className="time">VS</time>
                    <time className="date">{m.t.title}</time>
                    <div className="social-wrapper">
                      <Link href={`/tournament/?id=${m.t.id}`} className="pk_mini_link">
                        Bracket
                      </Link>
                    </div>
                  </div>
                  <div className="upcoming-card right has-before revealed" data-aos="fade-left">
                    <img src={`/images/team-logo-${(i * 2 + 1) % 6 + 1}.png`} width="86" height="81" loading="lazy" alt="" className="card-banner" />
                    <h3 className="h3 card-title">{m.b}</h3>
                    <div className="card-meta">{GAMES[m.t.game]?.name}</div>
                  </div>
                </li>
              ))}
              {upcomingFill.map((t, i) => (
                <li className="upcoming-item" key={t.id}>
                  <div className="upcoming-card left has-before revealed" data-aos="fade-right">
                    <img src={`/images/team-logo-${(i * 2) % 6 + 1}.png`} width="86" height="81" loading="lazy" alt="" className="card-banner" />
                    <h3 className="card-title">Your team</h3>
                    <div className="card-meta">{GAMES[t.game]?.name}</div>
                  </div>
                  <div className="upcoming-time revealed" data-aos="fade-up">
                    <time className="time">{new Date(t.starts_at).toLocaleTimeString("en-KE", { timeZone: "Africa/Nairobi", hour: "2-digit", minute: "2-digit" })}</time>
                    <time className="date">{new Date(t.starts_at).toLocaleDateString("en-KE", { timeZone: "Africa/Nairobi", day: "numeric", month: "short", year: "numeric" })}</time>
                    <div className="social-wrapper">
                      <Link href={`/tournament/?id=${t.id}`} className="pk_mini_link">
                        Book
                      </Link>
                    </div>
                  </div>
                  <div className="upcoming-card right has-before revealed" data-aos="fade-left">
                    <img src={`/images/team-logo-${(i * 2 + 1) % 6 + 1}.png`} width="86" height="81" loading="lazy" alt="" className="card-banner" />
                    <h3 className="h3 card-title">{t.title}</h3>
                    <div className="card-meta">{formatKsh(t.entry_fee)} entry</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="jarallax">
        <div className="de-gradient-edge-top"></div>
        <div className="de-gradient-edge-bottom"></div>
        <div className="container mt-3 game-cards">
          <div className="flex flex-sb">
            <div>
              <div className="subtitle" data-aos="fade-right">
                Most complete
              </div>
              <h2 className="title mt-15" data-aos="fade-left">
                Game Collection
              </h2>
            </div>
            <div data-aos="fade-left">
              <Link className="btn_2" href="/tournaments/">
                View all tournaments
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap flex-sb g-cards">
            {["codm", "freefire", "pubg", "bloodstrike"].map((g, i) => (
              <div className="gallery-item" data-aos="zoom-in-down" data-aos-duration={1500 + i * 300} key={g}>
                <div className="d-overlay">
                  {fromFee(g) && <div className="d-label">OPEN</div>}
                  <div className="d-text">
                    <h4>{GAMES[g].name}</h4>
                    <p>{fromFee(g) ? <>Starting at <span className="price">{formatKsh(fromFee(g))}</span></> : "New tournaments soon"}</p>
                    <Link className="btn_2 w-100" href={`/tournaments/?game=${g}`}>
                      Book Now
                    </Link>
                  </div>
                </div>
                <img
                  src={COVERS[g]}
                  className="img-fluid"
                  alt={GAMES[g].name}
                  onError={(e) => {
                    // If the outside picture is gone, show the game's own logo instead.
                    if (e.currentTarget.dataset.fb) return;
                    e.currentTarget.dataset.fb = "1";
                    e.currentTarget.src = GAMES[g].image;
                    e.currentTarget.classList.add("pk_fallback");
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {big && (
        <section className="prize_pool">
          <div className="de-gradient-edge-top"></div>
          <div className="de-gradient-edge-bottom"></div>
          <div className="container">
            <h2 data-aos="fade-up">TOTAL PRIZEPOOL</h2>
            <h1 data-aos="fade-up">{formatKsh(big.prize_pool).replace(" ", "")}</h1>
            <p className="pk_prize_for">{big.title}</p>
            <div className="prize_sec">
              {prizes[0] && (
                <div className="prize_data" data-aos="fade-up">
                  <h4>{prizes[0].place.toUpperCase()} PLACE</h4>
                  <h3>{prizes[0].value.replace(" ", "")}</h3>
                </div>
              )}
              {prizes.length > 1 && (
                <div className="second_t_prize flex flex-ar">
                  {prizes.slice(1, 3).map((p) => (
                    <div className="prize_data" data-aos="fade-up" key={p.place}>
                      <h4>{p.place.toUpperCase()} PLACE</h4>
                      <h3>{p.value.replace(" ", "")}</h3>
                    </div>
                  ))}
                </div>
              )}
              <Link className="tourmvp" href={`/tournament/?id=${big.id}`} data-aos="fade-up">
                BOOK YOUR SLOT · ENTRY {formatKsh(big.entry_fee).toUpperCase()}
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="anyquestion">
        <div className="container">
          <div className="flex flex-col flex-left flex-wrap">
            <div className="w-100" data-aos="zoom-in-left">
              <div className="subtitle mb-1">Do you have</div>
              <h2 className="title mt-1">Any questions?</h2>
            </div>
            <div className="flex mt-15 gap-15" id="accordionContainer">
              {[FAQ.slice(0, 3), FAQ.slice(3)].map((col, c) => (
                <div className="w-50" key={c}>
                  <div className="accordion-section" data-aos="fade-up">
                    {col.map(([q, a], i) => {
                      const id = `section${c * 3 + i + 1}`;
                      return (
                        <div className="accordion-section-title" key={id} onClick={() => setActiveSection(activeSection === id ? null : id)}>
                          <div className="accordion-header">{q}</div>
                          <div className={`accordion-section-content ${activeSection === id ? "active" : ""}`} id={id}>
                            <p>{a}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="downloadnow">
        <div className="container">
          <div className="donwloadbg flex p-relative">
            <div className="w-50" data-aos="fade-up">
              <div className="subtitle mb-1">Get the app</div>
              <h2 className="title mb-1">Play KE on your home screen</h2>
              <p className="mb-1">
                Install Play KE like an app: it opens full screen, loads fast and keeps your bookings one tap away. On iPhone, tap Share and then Add to
                Home Screen.
              </p>
              <InstallButton />
            </div>
            <img src="/images/misc/man-with-phone.webp" className="dw-img" alt="" data-aos="zoom-out" />
          </div>
        </div>
      </section>

      <section className="paymentmethods">
        <div className="container">
          <div className="flex flex-sb">
            <div data-aos="fade-right">
              <div className="subtitle mb-1">Payment Methods</div>
              <h2 className="title">We accept</h2>
            </div>
            <div data-aos="fade-left">
              <div className="flex gap-15">
                <div className="py-img pk_pay_badge mpesa">M-PESA</div>
                <div className="py-img pk_pay_badge soon">
                  Card &amp; PayPal
                  <small>coming soon</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
