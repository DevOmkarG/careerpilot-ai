export default function Logo({ subtitle = "AI resume intelligence", compact = false, dark = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`grid h-[30px] w-[30px] flex-shrink-0 place-items-center rounded-[9px] ${
          dark ? "bg-surface text-ink" : "bg-ink text-white"
        }`}
        aria-hidden="true"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m8.5 12.3 2.4 2.4 4.6-5" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-none">
          <span
            className={`block text-[17px] font-semibold tracking-[-0.01em] leading-[1.1] ${
              dark ? "text-white" : "text-ink"
            }`}
          >
            CareerPilot
          </span>
          {subtitle && (
            <span
              className={`block text-[10.5px] tracking-[0.02em] ${
                dark ? "text-white/60" : "text-muted"
              }`}
            >
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
