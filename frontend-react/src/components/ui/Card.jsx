const VARIANTS = {
  default: "bg-surface border border-line text-ink shadow-[0_1px_2px_rgba(13,22,38,0.03)]",
  paper: "bg-paper-2 border border-line text-ink",
  highlight: "bg-surface border-[1.5px] border-brand text-ink shadow-[0_30px_60px_-30px_rgba(31,86,240,0.35)]",
  dark: "bg-ink border border-white/10 text-white",
};

const PADDINGS = {
  none: "",
  sm: "p-5",
  md: "p-6 md:p-7",
  lg: "p-8",
};

export default function Card({
  children,
  variant = "default",
  padding = "md",
  hoverLift = false,
  className = "",
  ...props
}) {
  return (
    <div
      className={[
        "rounded-[18px]",
        VARIANTS[variant] || VARIANTS.default,
        PADDINGS[padding] ?? PADDINGS.md,
        hoverLift
          ? "transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-28px_rgba(13,22,38,0.22)]"
          : "",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
