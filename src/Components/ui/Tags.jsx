// Plain "A · B · C" tech list — no pills, keeps the page minimal.
export default function Tags({ items, max, className = "" }) {
  const shown = max ? items.slice(0, max) : items;
  return <p className={`tech ${className}`}>{shown.join(" · ")}</p>;
}
