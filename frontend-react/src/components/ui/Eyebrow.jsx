export default function Eyebrow({
  children,
  tone = "blue",
  dot = false,
  className = "",
}) {
  const toneClass =
    tone === "dark"
      ? "text-[#8fb0ff]"
      : tone === "muted"
      ? "text-muted"
      : tone === "ink"
      ? "text-ink-2"
      : "text-blue-ink";

  return (
    <div
      className={`inline-flex items-center gap-2.5 font-mono text-[12px] font-normal uppercase tracking-[0.08em] ${toneClass} ${className}`}
    >
      {dot && (
        <span
          className="h-[7px] w-[7px] rounded-full bg-green shadow-[0_0_0_4px_rgba(31,157,99,0.18)] animate-pulse"
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </div>
  );
}
