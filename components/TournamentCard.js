import Link from "next/link";
import { formatDate, formatKsh } from "@/lib/api";
import { GAMES } from "@/lib/core";

const STATUS = { open: "Registration open", closed: "Registration closed", in_progress: "Live now", finished: "Finished" };

export default function TournamentCard({ t }) {
  const left = Math.max(0, t.slots - (t.taken_count || 0));
  return (
    <Link href={`/tournament/?id=${t.id}`} className="pk_card">
      <div className="pk_card_img" style={{ backgroundImage: `url(${GAMES[t.game]?.image})` }}>
        <span className={`pk_status ${t.status}`}>{STATUS[t.status]}</span>
      </div>
      <div className="pk_card_body">
        <h3 style={{ fontSize: 20 }}>{t.title}</h3>
        <div className="pk_muted pk_small">
          {GAMES[t.game]?.name} · {t.format}
        </div>
        <div className="pk_muted pk_small">{formatDate(t.starts_at)}</div>
        <div className="pk_meta">
          <span>
            Entry <b>{formatKsh(t.entry_fee)}</b>
          </span>
          <span>
            Prize <b>{formatKsh(t.prize_pool)}</b>
          </span>
        </div>
        {t.status !== "finished" && (
          <>
            <div className="pk_meta">
              <span>
                {t.taken_count || 0} of {t.slots} slots taken
              </span>
              <span>{t.status === "open" ? `${left} left` : ""}</span>
            </div>
            <div className="pk_progress">
              <span style={{ width: `${Math.min(100, ((t.taken_count || 0) / t.slots) * 100)}%` }} />
            </div>
          </>
        )}
        <span className="btn_2">{t.status === "open" && left > 0 ? "Book a slot" : t.status === "finished" ? "See results" : "View bracket"}</span>
      </div>
    </Link>
  );
}
