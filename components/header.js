import Link from "next/link";
import { useRouter } from "next/router";
import { useState, useEffect, useRef } from "react";
import { FaBars, FaDiscord, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import Logo from "@/components/Logo";
import { loadProfile } from "@/lib/profile";
import { SITE, whatsappLink } from "@/lib/site";

const GAME_LINKS = [
  ["codm", "Call of Duty"],
  ["pubg", "PUBG Mobile"],
  ["freefire", "FREE FIRE"],
  ["bloodstrike", "BLOODSTRIKE"],
];

export default function Header() {
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDropdownOpen2, setIsDropdownOpen2] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [profile, setProfile] = useState(null);
  const dropdownRef = useRef(null);
  const dropdownRef2 = useRef(null);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
    setIsDropdownOpen2(false);
  };
  const toggleDropdown2 = () => {
    setIsDropdownOpen2(!isDropdownOpen2);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsDropdownOpen(false);
      if (dropdownRef2.current && !dropdownRef2.current.contains(event.target)) setIsDropdownOpen2(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    const read = () => setProfile(loadProfile());
    read();
    window.addEventListener("playke-profile", read);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("playke-profile", read);
    };
  }, []);

  // Close menus when the page changes.
  useEffect(() => {
    setMobile(false);
    setIsDropdownOpen(false);
    setIsDropdownOpen2(false);
  }, [router.asPath]);

  const socials = [
    [whatsappLink(), FaWhatsapp, "WhatsApp"],
    [SITE.discord, FaDiscord, "Discord"],
    [SITE.instagram, FaInstagram, "Instagram"],
    [SITE.tiktok, FaTiktok, "TikTok"],
  ].filter(([href]) => href);

  const active = (href) => (href === "/" ? router.pathname === "/" : router.pathname.startsWith(href.replace(/\/$/, "")));

  const games = (
    <ul>
      {GAME_LINKS.map(([g, label]) => (
        <li key={g}>
          <Link href={`/tournaments/?game=${g}`}>{label}</Link>
        </li>
      ))}
    </ul>
  );
  const tournaments = (
    <ul>
      <li>
        <Link href="/tournaments/">Upcoming</Link>
      </li>
      <li>
        <Link href="/tournaments/?view=past">Past results</Link>
      </li>
      <li>
        <Link href="/leaderboard/">Leaderboard</Link>
      </li>
    </ul>
  );

  return (
    <header className={router.pathname === "/" ? "pk_header_home" : "pk_header_inner"}>
      <nav className="container">
        <div className="nav1 flex">
          <div className="icons flex">
            {socials.map(([href, Icon, label]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
          <div className="lsbtn flex">
            {profile?.name ? (
              <Link href="/profile/">
                <button>MY PROFILE</button>
              </Link>
            ) : (
              <>
                <Link href="/auth/login/">
                  <button>LOGIN</button>
                </Link>
                <Link href="/auth/signup/">
                  <button>SIGN UP</button>
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="mainnav flex">
          <div className="logo">
            <h1>
              <Link href="/">
                <Logo />
              </Link>
            </h1>
          </div>
          <div className="navlist">
            <ul className="flex">
              <li>
                <Link href="/" className={active("/") ? "active" : ""}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/news/" className={active("/news/") ? "active" : ""}>
                  News
                </Link>
              </li>
              <li className="dropdown_games" ref={dropdownRef}>
                <a href="#" onClick={(e) => (e.preventDefault(), toggleDropdown())}>
                  Games
                </a>
                {isDropdownOpen && games}
              </li>
              <li className="dropdown_games" ref={dropdownRef2}>
                <a href="#" className={active("/tournament") ? "active" : ""} onClick={(e) => (e.preventDefault(), toggleDropdown2())}>
                  Tournaments
                </a>
                {isDropdownOpen2 && tournaments}
              </li>
              <li>
                <Link href="/community/" className={active("/community/") ? "active" : ""}>
                  Community
                </Link>
              </li>
              <li>
                <Link href="/contact/" className={active("/contact/") ? "active" : ""}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="mobilemenubar">
            <button aria-label="Open menu" onClick={() => setMobile(true)}>
              <FaBars />
            </button>
          </div>
        </div>
      </nav>
      <div className={mobile ? "navlistmobile active" : "navlistmobile"}>
        <div className="flex flex-sb mobilebarlogo">
          <h1>
            <Logo />
          </h1>
          <button aria-label="Close menu" onClick={() => setMobile(false)}>
            <IoClose />
          </button>
        </div>
        <ul className="flex flex-col flex-left gap-1 mt-2">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/news/">News</Link>
          </li>
          <li className="dropdown_gamesmobile" onClick={toggleDropdown}>
            <a href="#" onClick={(e) => e.preventDefault()}>
              Games
            </a>
            {isDropdownOpen && games}
          </li>
          <li className="dropdown_gamesmobile" onClick={toggleDropdown2}>
            <a href="#" onClick={(e) => e.preventDefault()}>
              Tournaments
            </a>
            {isDropdownOpen2 && tournaments}
          </li>
          <li>
            <Link href="/community/">Community</Link>
          </li>
          <li>
            <Link href="/contact/">Contact</Link>
          </li>
          <li>
            <Link href={profile?.name ? "/profile/" : "/auth/signup/"}>{profile?.name ? "My profile" : "Sign up"}</Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
