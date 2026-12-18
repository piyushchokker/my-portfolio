// Small muted label above a section; spacing does the separating, not rules.
export default function SectionHeader({ id, title, action }) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {action && <div className="shrink-0 text-[13px] text-muted">{action}</div>}
    </div>
  );
}
