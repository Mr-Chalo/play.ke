// Contact and social links. Set these in Vercel (Environment Variables) when you have them.
// A link that is not set is simply not shown.
export const SITE = {
  name: "Play KE",
  tagline: "Kenya's No.1 Esports Tournament Platform",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "", // e.g. 254712345678
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  discord: process.env.NEXT_PUBLIC_DISCORD_URL || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "",
};

export function whatsappLink(text = "") {
  if (!SITE.whatsapp) return "";
  return `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
