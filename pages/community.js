import Head from "next/head";
import Link from "next/link";
import { SITE, whatsappLink } from "@/lib/site";

export default function Community() {
  const links = [
    ["WhatsApp", whatsappLink()],
    ["Discord", SITE.discord],
    ["Instagram", SITE.instagram],
    ["TikTok", SITE.tiktok],
  ].filter(([, href]) => href);
  return (
    <>
      <Head>
        <title>Community | Play KE</title>
      </Head>
      <div className="pk_page">
        <div className="container">
          <div className="subtitle">Community</div>
          <h2 className="title mt-15" style={{ fontSize: "clamp(32px, 6vw, 44px)" }}>
            Join the squad
          </h2>
          <p className="pk_prose">Meet other players, find teammates and hear about new tournaments first.</p>
          <div className="pk_ctas">
            {links.map(([label, href]) => (
              <a key={label} href={href} className="pk_btn" target="_blank" rel="noreferrer">
                {label}
              </a>
            ))}
            <Link href="/leaderboard/" className="pk_btn ghost">
              See the leaderboard
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
