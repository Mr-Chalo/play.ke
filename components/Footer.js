import Link from "next/link";
import { useState } from "react";
import { FaDiscord, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import Logo from "@/components/Logo";
import { sendContact } from "@/lib/api";
import { SITE, whatsappLink } from "@/lib/site";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sub, setSub] = useState("");
  const socials = [
    [whatsappLink(), FaWhatsapp, "WhatsApp"],
    [SITE.discord, FaDiscord, "Discord"],
    [SITE.instagram, FaInstagram, "Instagram"],
    [SITE.tiktok, FaTiktok, "TikTok"],
  ].filter(([href]) => href);

  const subscribe = async (e) => {
    e.preventDefault();
    try {
      await sendContact({ name: "Newsletter sign-up", email, message: "Please add me to the Play KE newsletter." });
      setSub("You're on the list.");
      setEmail("");
    } catch (x) {
      setSub(x.message);
    }
  };

  return (
    <footer>
      <div className="container">
        <div className="flex gap-2 flex-left">
          <div className="w-33">
            <Logo />
            <p className="mt-1">
              Play KE runs mobile esports tournaments for Kenyan gamers: PUBG Mobile, Free Fire, Call of Duty Mobile and Blood Strike. Book your slot,
              pay entry by M-Pesa and play for real prizes.
            </p>
          </div>
          <div className="w-33">
            <div className="flex flex-left gap-2">
              <div className="w-66">
                <div className="widget">
                  <h5 className="mb-1">Tournaments</h5>
                  <ul>
                    <li>
                      <Link href="/tournaments/?game=pubg">PUBG Mobile</Link>
                    </li>
                    <li>
                      <Link href="/tournaments/?game=freefire">Free Fire</Link>
                    </li>
                    <li>
                      <Link href="/tournaments/?game=codm">Call of Duty Mobile</Link>
                    </li>
                    <li>
                      <Link href="/tournaments/?game=bloodstrike">Blood Strike</Link>
                    </li>
                    <li>
                      <Link href="/tournaments/?view=past">Past results</Link>
                    </li>
                    <li>
                      <Link href="/leaderboard/">Leaderboard</Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="w-66">
                <div className="widget">
                  <h5 className="mb-1">Pages</h5>
                  <ul>
                    <li>
                      <Link href="/about/">About Us</Link>
                    </li>
                    <li>
                      <Link href="/news/">News</Link>
                    </li>
                    <li>
                      <Link href="/sponsors/">Sponsors</Link>
                    </li>
                    <li>
                      <Link href="/community/">Community</Link>
                    </li>
                    <li>
                      <Link href="/profile/">My profile</Link>
                    </li>
                    <li>
                      <Link href="/contact/">Contact</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="w-33">
            <div className="widget">
              <h5 className="mb-1">Newsletter</h5>
              <form className="form-dark" id="form_subscribe" onSubmit={subscribe}>
                <div className="text-center">
                  <input className="form-control" id="txt_subscribe" placeholder="enter your email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  <button type="submit" className="btn_2 p-absolute" aria-label="Subscribe">
                    →
                  </button>
                </div>
              </form>
              <small>{sub || "Tournament news first. We don't spam."}</small>
              {socials.length > 0 && (
                <div className="widget mt-2">
                  <h5>Follow Us on</h5>
                  <div className="social-icons flex gap-1 mt-1">
                    {socials.map(([href, Icon, label]) => (
                      <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                        <i>
                          <Icon />
                        </i>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="subfooter">
        <div className="container">
          <div className="flex flex-sb">
            <div>Copyright &copy; {new Date().getFullYear()} Play KE</div>
            <ul className="menu-simple flex gap-2">
              <li>
                <Link href="/admin/">Organisers</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
