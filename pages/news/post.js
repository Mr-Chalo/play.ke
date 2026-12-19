import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { formatDate, listPosts } from "@/lib/api";
import { GAMES } from "@/lib/core";

export default function Post() {
  const router = useRouter();
  const id = typeof router.query.id === "string" ? router.query.id : null;
  const [post, setPost] = useState(undefined);
  useEffect(() => {
    if (!router.isReady) return;
    listPosts()
      .then((all) => setPost(all.find((p) => p.id === id) || null))
      .catch(() => setPost(null));
  }, [router.isReady, id]);

  return (
    <>
      <Head>
        <title>{post?.title ? `${post.title} | Play KE` : "Play KE news"}</title>
      </Head>
      <div className="pk_page">
        <div className="container">
          <Link href="/news/" className="pk_muted pk_small">
            ← All news and blogs
          </Link>
          {post === undefined && <p className="pk_muted mt-2">Loading…</p>}
          {post === null && <p className="pk_error mt-2">We couldn&apos;t find that post.</p>}
          {post && (
            <article className="pk_prose mt-2">
              <span className="pk_kicker">
                {post.category === "blog" ? "Blog" : "News"}
                {post.game ? ` · ${GAMES[post.game]?.name}` : ""}
              </span>
              <h1 style={{ fontSize: "clamp(28px, 5vw, 40px)", margin: "8px 0" }}>{post.title}</h1>
              <p className="pk_muted pk_small">{formatDate(post.published_at)}</p>
              {post.body.split(/\n{2,}/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <Link href="/tournaments/" className="pk_btn mt-2">
                See tournaments
              </Link>
            </article>
          )}
        </div>
      </div>
    </>
  );
}
