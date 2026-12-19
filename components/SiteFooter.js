import Link from "next/link";
import { FaDiscord, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { SITE, whatsappLink } from "@/lib/site";

export default function SiteFooter() {
  const socials = [
    [whatsappLink(), FaWhatsapp, "WhatsApp"],
    [SITE.discord, FaDiscord, "Discord"],
    [SITE.instagram, FaInstagram, "Instagram"],
    [SITE.tiktok, FaTiktok, "TikTok"],
  ].filter(([href]) => href);
  return (
    <div className="pk_footer">
      <div className="container pk_footer_grid">
        <div>
          <div className="pk_brand">
            <span className="pk_brand_mark">P</span>
            <span>
              Play<b>KE</b>
            </span>
          </div>
          <p className="pk_muted pk_small mt-1">
            Mobile esports tournaments for Kenyan gamers. Book a slot, pay by M-Pesa and play for real prizes.
          </p>
          {socials.length > 0 && (
            <div className="pk_socials">
              {socials.map(([href, Icon, label]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                  <Icon />
                </a>
              ))}
            </div>
          )}
        </div>
        <div>
          <h5>Play</h5>
          <Link href="/tournaments/">Tournaments</Link>
          <Link href="/tournaments/?view=past">Past events</Link>
          <Link href="/leaderboard/">Leaderboard</Link>
          <Link href="/profile/">My profile</Link>
        </div>
        <div>
          <h5>Play KE</h5>
          <Link href="/about/">About</Link>
          <Link href="/news/">News and blogs</Link>
          <Link href="/sponsors/">Sponsors</Link>
          <Link href="/contact/">Contact</Link>
        </div>
      </div>
      <div className="container pk_footer_base pk_small pk_muted">
        <span>© {new Date().getFullYear()} Play KE</span>
        <Link href="/admin/">Organisers</Link>
      </div>
    </div>
  );
}
