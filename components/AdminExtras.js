import { useEffect, useState } from "react";
import { admin, formatDate, listPosts } from "@/lib/api";
import { GAMES } from "@/lib/core";
import { maskPhone } from "@/lib/phone";

const EMPTY_POST = { title: "", category: "news", game: "", excerpt: "", body: "" };

export function NewsAdmin() {
  const [posts, setPosts] = useState([]);
  const [edit, setEdit] = useState(null);
  const [msg, setMsg] = useState("");
  const load = () => listPosts().then(setPosts).catch((e) => setMsg(e.message));
  useEffect(() => {
    load();
  }, []);
  const set = (k) => (e) => setEdit({ ...edit, [k]: e.target.value });
  const save = async (e) => {
    e.preventDefault();
    try {
      await admin.savePost(edit);
      setEdit(null);
      setMsg("Post saved.");
      load();
    } catch (x) {
      setMsg(x.message);
    }
  };
  return (
    <div className="pk_panel">
      <div className="flex flex-sb" style={{ flexWrap: "wrap", gap: 10, alignItems: "center" }}>
        <h3>News and blogs</h3>
        <button className="pk_btn small" onClick={() => setEdit(EMPTY_POST)}>
          New post
        </button>
      </div>
      {msg && <p className="pk_ok">{msg}</p>}
      {edit && (
        <form className="pk_form" onSubmit={save}>
          <label>Title</label>
          <input value={edit.title} onChange={set("title")} required />
          <div className="pk_row">
            <div>
              <label>Type</label>
              <select value={edit.category} onChange={set("category")}>
                <option value="news">News</option>
                <option value="blog">Blog</option>
              </select>
            </div>
            <div>
              <label>Game (optional)</label>
              <select value={edit.game} onChange={set("game")}>
                <option value="">Any</option>
                {Object.entries(GAMES).map(([k, g]) => (
                  <option key={k} value={k}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <label>Short summary</label>
          <input value={edit.excerpt} onChange={set("excerpt")} />
          <label>Text</label>
          <textarea rows={8} value={edit.body} onChange={set("body")} required />
          <div className="flex gap-1 mt-2">
            <button className="pk_btn">Publish</button>
            <button type="button" className="pk_btn ghost" onClick={() => setEdit(null)}>
              Cancel
            </button>
          </div>
        </form>
      )}
      <ul className="pk_teams mt-1">
        {posts.map((p) => (
          <li key={p.id}>
            <span>
              {p.title} <span className="pk_muted pk_small">· {p.category}</span>
            </span>
            <span style={{ whiteSpace: "nowrap" }}>
              <button className="pk_btn small ghost" onClick={() => setEdit(p)}>
                Edit
              </button>{" "}
              <button
                className="pk_btn small ghost"
                onClick={async () => {
                  if (!window.confirm(`Delete "${p.title}"?`)) return;
                  await admin.deletePost(p.id);
                  load();
                }}
              >
                Delete
              </button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function InboxAdmin() {
  const [rows, setRows] = useState(null);
  useEffect(() => {
    admin.listMessages().then(setRows).catch(() => setRows([]));
  }, []);
  return (
    <div className="pk_panel">
      <h3>Contact messages</h3>
      {!rows && <p className="pk_muted">Loading…</p>}
      {rows && !rows.length && <p className="pk_muted">No messages yet. Messages from the contact form land here.</p>}
      {rows?.map((m) => (
        <div className="pk_notice" key={m.id}>
          <b>{m.name}</b> · {[m.email, m.phone].filter(Boolean).join(" · ")} · <span className="pk_muted">{formatDate(m.created_at)}</span>
          <div style={{ whiteSpace: "pre-line", marginTop: 4 }}>{m.message}</div>
        </div>
      ))}
    </div>
  );
}

export function OutboxAdmin() {
  const [rows, setRows] = useState(null);
  useEffect(() => {
    admin.listOutbox().then(setRows).catch(() => setRows([]));
  }, []);
  return (
    <div className="pk_panel">
      <h3>Messages sent</h3>
      <p className="pk_muted pk_small">
        Approvals and rejections queue an SMS, and an email when the player gave one. Nothing is sent yet: an SMS and email service is a later step,
        so they are listed here.
      </p>
      {!rows && <p className="pk_muted">Loading…</p>}
      {rows && !rows.length && <p className="pk_muted">Nothing yet. Approve a booking to see its confirmation here.</p>}
      {rows?.map((m) => (
        <div className="pk_notice" key={m.id}>
          <b>{m.channel === "sms" ? "SMS" : "Email"}</b> to {m.channel === "sms" ? maskPhone(m.to) : m.to} ·{" "}
          <span className="pk_muted">{formatDate(m.created_at)} · not sent (demo)</span>
          <div style={{ marginTop: 4 }}>{m.body}</div>
        </div>
      ))}
    </div>
  );
}
