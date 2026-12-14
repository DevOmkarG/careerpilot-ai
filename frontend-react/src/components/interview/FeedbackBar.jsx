import { useReducedMotion } from "framer-motion";

export default function FeedbackBar({ label, value, max = 10, color = "blue" }) {
  const reduced = useReducedMotion();
  const num = Number(value) || 0;
  const pct = Math.max(0, Math.min((num / max) * 100, 100));

  const barColor =
    color === "green"
      ? "bg-green"
      : color === "amber"
      ? "bg-amber"
      : "bg-brand";

  return (
    <div className="grid grid-cols-[90px_1fr_36px] items-center gap-3 text-[13.5px]">
      <span className="truncate text-ink-2">{label}</span>
      <div className="h-[6px] w-full overflow-hidden rounded-full bg-[#ece9df]">
        <div
          className={`h-full rounded-full ${barColor}`}
          style={{
            width: `${pct}%`,
            transition: reduced ? "none" : "width 1.1s cubic-bezier(0.2, 0.7, 0.2, 1)",
          }}
        />
      </div>
      <span className="text-right font-mono text-[12.5px] font-medium text-ink tabular-nums">
        {num}
      </span>
    </div>
  );
}
