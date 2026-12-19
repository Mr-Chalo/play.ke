import Head from "next/head";
import Link from "next/link";

export default function About() {
  return (
    <>
      <Head>
        <title>About | Play KE</title>
      </Head>
      <div className="pk_page">
        <div className="container">
          <div className="subtitle">About us</div>
          <h2 className="title mt-15" style={{ fontSize: "clamp(32px, 6vw, 44px)" }}>
            Play KE
          </h2>
          <div className="pk_prose mt-1">
            <p>
              Play KE runs mobile esports tournaments for Kenyan gamers: PUBG Mobile, Free Fire, Call of Duty Mobile and Blood Strike. Players
              book a slot online, pay the entry fee by M-Pesa and compete for real prizes.
            </p>
            <h3>Our mission</h3>
            <p>Grow esports in Kenya by making it easy to find, join and run fair, well-organised tournaments.</p>
            <h3>Our vision</h3>
            <p>Create real opportunities for Kenyan gamers, from local cups to the teams and players who go on to compete beyond Kenya.</p>
            <h3>Partners</h3>
            <p>
              We work with brands who want to reach Kenya&apos;s gaming community. <Link href="/sponsors/">See sponsorship</Link> or{" "}
              <Link href="/contact/">get in touch</Link>.
            </p>
          </div>
          <Link href="/tournaments/" className="pk_btn mt-2">
            Join a tournament
          </Link>
        </div>
      </div>
    </>
  );
}
