import Eyebrow from "./Eyebrow";

export default function PageTitle({ badge, title, subtitle, actions, className = "" }) {
  return (
    <div
      className={`flex flex-col justify-between gap-5 sm:flex-row sm:items-end ${className}`}
    >
      <div>
        {badge && <Eyebrow className="mb-3">{badge}</Eyebrow>}
        <h1 className="font-serif text-[38px] leading-[1.04] tracking-[-0.02em] text-ink md:text-[48px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2.5 max-w-2xl text-[16px] leading-relaxed text-ink-2">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>}
    </div>
  );
}
