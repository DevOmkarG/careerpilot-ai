export default function SkillChip({ label, variant = "found", className = "" }) {
  if (variant === "missing") {
    return (
      <span
        className={`inline-flex items-center rounded-full border border-dashed border-brand bg-transparent px-3.5 py-1.5 text-[12.5px] font-medium text-brand ${className}`}
      >
        + {label}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border border-line bg-[#f1eee5] px-3.5 py-1.5 text-[12.5px] font-medium text-ink-2 ${className}`}
    >
      {label}
    </span>
  );
}
