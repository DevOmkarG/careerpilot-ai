import Button from "./Button";

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  actionTo,
  className = "",
}) {
  return (
    <div
      className={`mx-auto max-w-lg rounded-[18px] border border-line bg-surface p-8 text-center md:p-10 ${className}`}
    >
      {icon && (
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-[14px] border border-line bg-paper text-ink-2">
          {icon}
        </div>
      )}
      <h2 className="font-serif text-[32px] leading-tight tracking-[-0.02em] text-ink">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-2.5 max-w-sm text-[15px] leading-relaxed text-ink-2">
          {description}
        </p>
      )}
      {actionLabel && (
        <div className="mt-6">
          <Button
            variant="blue"
            arrow
            to={actionTo}
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
