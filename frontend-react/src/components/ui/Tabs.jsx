export default function Tabs({ tabs = [], active, onChange, className = "" }) {
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1 rounded-full border border-line bg-paper-2 p-1 ${className}`}
      role="tablist"
    >
      {tabs.map((tab) => {
        const value = typeof tab === "string" ? tab : tab.value;
        const label = typeof tab === "string" ? tab : tab.label;
        const isActive = active === value;
        return (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(value)}
            className={`min-h-[38px] rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
              isActive
                ? "bg-surface text-ink shadow-[0_1px_2px_rgba(13,22,38,0.06)]"
                : "text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
