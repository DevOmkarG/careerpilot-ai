import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from "lucide-react";

const TONES = {
  info: {
    wrap: "border-brand/25 bg-brand/5 text-ink",
    icon: Info,
    iconColor: "text-brand",
  },
  success: {
    wrap: "border-green/30 bg-green/10 text-ink",
    icon: CheckCircle2,
    iconColor: "text-green",
  },
  warning: {
    wrap: "border-amber/40 bg-amber/15 text-ink",
    icon: AlertTriangle,
    iconColor: "text-amber",
  },
  error: {
    wrap: "border-red-200 bg-red-50 text-red-900",
    icon: AlertCircle,
    iconColor: "text-red-700",
  },
};

export default function Alert({
  tone = "info",
  title,
  children,
  onDismiss,
  className = "",
}) {
  const cfg = TONES[tone] || TONES.info;
  const Icon = cfg.icon;

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-[14px] border px-4 py-3.5 text-[14px] ${cfg.wrap} ${className}`}
    >
      <Icon size={18} className={`mt-0.5 shrink-0 ${cfg.iconColor}`} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold leading-snug">{title}</p>}
        {children && <div className={title ? "mt-0.5 text-ink-2" : ""}>{children}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          className="rounded-full p-1 text-muted hover:bg-ink/5 hover:text-ink cursor-pointer"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
