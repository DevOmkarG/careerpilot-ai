import Card from "./Card";

export default function StatCard({ icon, title, value, hint, className = "" }) {
  return (
    <Card className={className}>
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
          {title}
        </span>
        {icon && <span className="text-ink-2">{icon}</span>}
      </div>
      <div className="mt-3 font-serif text-[44px] leading-none tracking-[-0.02em] text-ink tabular-nums">
        {value}
      </div>
      {hint && <p className="mt-2 text-[13px] text-muted">{hint}</p>}
    </Card>
  );
}
