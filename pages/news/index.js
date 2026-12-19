import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatDate, listPosts } from "@/lib/api";

const PICS = ["/images/slider/1.webp", "/images/slider/2.webp", "/images/slider/3.webp", "/images/slider/4.webp"];

export default function News() {
  const [posts, setPosts] = useState(null);
  useEffect(() => {
    listPosts().then(setPosts).catch(() => setPosts([]));
  }, []);
  return (
    <>
      <Head>
        <title>Gaming News | Play KE</title>
        <meta name="description" content="Esports news from Kenya, tournament announcements and tips for PUBG Mobile, Free Fire, CODM and Blood Strike." />
      </Head>
      <div className="news_page">
        <div className="top_news_title">
          <div className="container">
            <div className="w-100" data-aos="fade-right">
              <div className="subtitle mtb-1">Latest From Us</div>
              <h2 className="title mb-1">News &amp; Blogs</h2>
            </div>
          </div>
          <div className="de-gradient-edge-bottom"></div>
        </div>
        <div className="news_cards_sec">
          <div className="container news_cards">
            {!posts && <p className="pk_muted">Loading…</p>}
            {posts?.map((p, i) => (
              <Link href={`/news/post/?id=${p.id}`} className="news_card" data-aos="fade-up" key={p.id}>
                <div className="news_card_img">
                  <img src={PICS[i % PICS.length]} alt="" />
                </div>
                <span>
                  {formatDate(p.published_at)} · {p.category === "blog" ? "Blog" : "News"}
                </span>
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
