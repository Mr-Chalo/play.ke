import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatDate, listPosts } from "@/lib/api";
import { GAMES } from "@/lib/core";

export default function News() {
  const [posts, setPosts] = useState(null);
  const [kind, setKind] = useState("all");
  useEffect(() => {
    listPosts().then(setPosts).catch(() => setPosts([]));
  }, []);
  const shown = (posts || []).filter((p) => kind === "all" || p.category === kind);
  return (
    <>
      <Head>
        <title>News and blogs | Play KE</title>
        <meta name="description" content="Esports news from Kenya, tournament announcements and tips for PUBG Mobile, Free Fire, CODM and Blood Strike." />
      </Head>
      <div className="pk_page">
        <div className="container">
          <div className="subtitle">Latest from Play KE</div>
          <h2 className="title mt-15" style={{ fontSize: "clamp(32px, 6vw, 44px)" }}>
            News and blogs
          </h2>
          <div className="pk_tabs mt-1">
            {[
              ["all", "Everything"],
              ["news", "News"],
              ["blog", "Tips and blogs"],
            ].map(([k, l]) => (
              <button key={k} className={`pk_chip ${kind === k ? "active" : ""}`} onClick={() => setKind(k)}>
                {l}
              </button>
            ))}
          </div>
          {!posts && <p className="pk_muted">Loading…</p>}
          {posts && !shown.length && <p className="pk_muted">No posts yet.</p>}
          <div className="pk_grid">
            {shown.map((p) => (
              <Link key={p.id} href={`/news/post/?id=${p.id}`} className="pk_post_card">
                <span className="pk_kicker">
                  {p.category === "blog" ? "Blog" : "News"}
                  {p.game ? ` · ${GAMES[p.game]?.name}` : ""}
                </span>
                <h3>{p.title}</h3>
                <span className="pk_muted pk_small">{p.excerpt}</span>
                <span className="pk_muted pk_small">{formatDate(p.published_at)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
