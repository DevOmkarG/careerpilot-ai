import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const VARIANTS = {
  dark: "bg-ink text-white border-transparent hover:bg-black",
  blue: "bg-brand text-white border-transparent hover:bg-blue-ink",
  line: "bg-transparent text-ink border-ink/80 hover:bg-paper-2 hover:border-ink",
  subtle: "bg-surface text-ink border-line hover:bg-paper-2",
  ghost: "bg-transparent text-ink-2 border-transparent hover:bg-paper-2 hover:text-ink",
  danger: "bg-red-50 text-red-700 border-red-200 hover:bg-red-100",
};

const SIZES = {
  sm: "px-4 py-2 text-[14px] min-h-[40px]",
  md: "px-5 py-2.5 text-[15px] min-h-[44px]",
  lg: "px-6 py-3 text-[15px] min-h-[46px]",
};

export default function Button({
  children,
  variant = "dark",
  size = "md",
  arrow = false,
  icon = null,
  to,
  href,
  type = "button",
  className = "",
  disabled = false,
  ...props
}) {
  const classes = [
    "group inline-flex items-center justify-center gap-2.5 rounded-full border font-medium whitespace-nowrap cursor-pointer",
    "transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-[1px] active:translate-y-0",
    "disabled:opacity-55 disabled:pointer-events-none",
    VARIANTS[variant] || VARIANTS.dark,
    SIZES[size] || SIZES.md,
    className,
  ].join(" ");

  const content = (
    <>
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          size={16}
          className="shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {content}
    </button>
  );
}
