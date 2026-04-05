function SummaryCard({ title, value, icon: Icon, tone = 'neutral' }) {
  const toneClass = {
    neutral: 'from-brand-secondary/20 to-brand-primary/10',
    success: 'from-success/20 to-success/5',
    danger: 'from-danger/20 to-danger/5'
  }[tone];

  return (
    <article className="card relative overflow-hidden p-5">
      <div className={`absolute inset-0 bg-gradient-to-br ${toneClass}`} aria-hidden="true" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-text-muted">{title}</p>
          <h3 className="mt-2 text-2xl font-extrabold tracking-tight">{value}</h3>
        </div>
        <div className="rounded-xl border border-canvas-border bg-canvas-card/70 p-2">
          <Icon size={20} className="text-brand-primary" />
        </div>
      </div>
    </article>
  );
}

export default SummaryCard;
