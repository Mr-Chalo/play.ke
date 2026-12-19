// Shows "label: value" lines (like a prize breakdown) as a neat list.
export default function Lines({ text }) {
  if (!text) return null;
  return (
    <ul className="pk_teams">
      {text
        .split("\n")
        .filter(Boolean)
        .map((l, i) => {
          const [a, ...b] = l.split(":");
          return (
            <li key={i}>
              <span>{b.length ? a : l}</span>
              <span>{b.join(":").trim()}</span>
            </li>
          );
        })}
    </ul>
  );
}

