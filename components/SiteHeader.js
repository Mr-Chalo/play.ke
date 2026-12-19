import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { FaBars } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { loadProfile } from "@/lib/profile";

const NAV = [
  ["/", "Home"],
  ["/tournaments/", "Tournaments"],
  ["/news/", "News"],
  ["/leaderboard/", "Leaderboard"],
  ["/about/", "About"],
  ["/contact/", "Contact"],
];

export default function SiteHeader() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const read = () => setProfile(loadProfile());
    read();
    window.addEventListener("playke-profile", read);
    return () => window.removeEventListener("playke-profile", read);
  }, []);

  useEffect(() => setOpen(false), [router.asPath]);

  const active = (href) => (href === "/" ? router.pathname === "/" : router.pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <div className="pk_header">
      <div className="container pk_header_row">
        <Link href="/" className="pk_brand" aria-label="Play KE home">
          <span className="pk_brand_mark">P</span>
          <span>
            Play<b>KE</b>
          </span>
        </Link>
        <nav className={`pk_nav ${open ? "open" : ""}`}>
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} className={active(href) ? "active" : ""}>
              {label}
            </Link>
          ))}
          <Link href="/profile/" className="pk_nav_profile">
            {profile?.name ? `My profile` : "Sign up"}
          </Link>
        </nav>
        <div className="pk_header_actions">
          <Link href="/tournaments/" className="pk_btn small pk_header_cta">
            Join a tournament
          </Link>
          <button className="pk_menu_btn" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <IoClose /> : <FaBars />}
          </button>
        </div>
      </div>
    </div>
  );
}
