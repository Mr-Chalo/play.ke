import Head from "next/head";
import Link from "next/link";

export default function Sponsors() {
  return (
    <>
      <Head>
        <title>Sponsors | Play KE</title>
      </Head>
      <div className="pk_page">
        <div className="container">
          <div className="subtitle">Partners</div>
          <h2 className="title mt-15" style={{ fontSize: "clamp(32px, 6vw, 44px)" }}>
            Sponsors
          </h2>
          <p className="pk_prose">
            Put your brand in front of Kenya&apos;s mobile gamers. Sponsors appear on tournament pages, on stream and here.
          </p>
          <div className="pk_sponsor_strip mt-2">
            {["Title sponsor", "Prize partner", "Gear partner", "Media partner"].map((s) => (
              <div className="pk_sponsor_slot" key={s}>
                {s}
                <br />
                <span className="pk_small">Available</span>
              </div>
            ))}
          </div>
          <div className="pk_steps mt-2">
            {[
              ["Tournament naming", "Your name on a cup, its page and its bracket."],
              ["Prize pool top-up", "Grow the prizes and get thanked in every match."],
              ["Ad slots", "Banner space on the site and in the app."],
              ["Giveaways", "Data bundles, airtime or gear for top players."],
            ].map(([h, p]) => (
              <div className="pk_step" key={h}>
                <h4>{h}</h4>
                <p>{p}</p>
              </div>
            ))}
          </div>
          <Link href="/contact/?topic=sponsorship" className="pk_btn mt-2">
            Talk to us about sponsorship
          </Link>
        </div>
      </div>
    </>
  );
}
