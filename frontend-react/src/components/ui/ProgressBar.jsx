import { useReducedMotion } from "framer-motion";

const BAR_COLORS = {
  blue: "bg-brand",
  green: "bg-green",
  amber: "bg-amber",
  ink: "bg-ink",
};

export default function ProgressBar({
  value = 0,
  max = 100,
  color = "blue",
  label,
  valueText,
  height = "h-1.5",
  className = "",
}) {
  const reduced = useReducedMotion();
  const pct = Math.max(0, Math.min((Number(value) / max) * 100, 100));

  return (
    <div className={className}>
      {(label || valueText !== undefined) && (
        <div className="mb-1.5 flex items-center justify-between gap-3 text-[13px]">
          {label && <span className="text-ink-2">{label}</span>}
          {valueText !== undefined && (
            <span className="font-mono text-[12px] text-ink tabular-nums">{valueText}</span>
          )}
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-paper-2 ${height}`}>
        <div
          className={`h-full rounded-full ${BAR_COLORS[color] || BAR_COLORS.blue}`}
          style={{
            width: `${pct}%`,
            transition: reduced ? "none" : "width 1.1s cubic-bezier(0.2, 0.7, 0.2, 1)",
          }}
        />
      </div>
    </div>
  );
}
