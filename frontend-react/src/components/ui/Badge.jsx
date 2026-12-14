const BADGE_VARIANTS = {
  neutral: "bg-paper-2 border border-line text-ink-2",
  surface: "bg-surface border border-line text-ink-2",
  blue: "bg-brand/10 border border-brand/25 text-blue-ink",
  solidBlue: "bg-brand border border-transparent text-white font-mono uppercase tracking-[0.08em]",
  green: "bg-green/10 border border-green/25 text-green",
  amber: "bg-amber/15 border border-amber/35 text-ink",
  danger: "bg-red-50 border border-red-200 text-red-700",
  missing: "bg-transparent border border-dashed border-brand text-brand",
};

export default function Badge({
  children,
  variant = "neutral",
  size = "md",
  className = "",
}) {
  const sizeClass =
    size === "sm"
      ? "px-2.5 py-0.5 text-[11px]"
      : "px-3 py-1 text-[12px]";

  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full font-medium leading-none whitespace-nowrap",
        sizeClass,
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral,
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
