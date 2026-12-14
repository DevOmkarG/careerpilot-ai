import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Badge, Card, Eyebrow } from "../ui";

export default function ImprovementCard({ suggestions = [] }) {
  const list = Array.isArray(suggestions) ? suggestions.slice(0, 5) : [];

  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Eyebrow>Fix next</Eyebrow>
          <h2 className="mt-2 font-serif text-[32px] leading-tight tracking-[-0.015em] text-ink">
            Biggest wins first
          </h2>
        </div>
        <Badge variant="amber">{list.length}</Badge>
      </div>

      {list.length > 0 ? (
        <div className="mt-6 space-y-3">
          {list.map((item, idx) => {
            const isObject = item && typeof item === "object";
            const title = isObject ? item.title || item.text || "" : String(item);
            const description = isObject ? item.description || item.reason : null;
            const priority = isObject ? item.priority : idx === 0 ? "Priority" : null;
            const impact =
              isObject && typeof item.impact === "number" && item.impact > 0
                ? `+${item.impact}`
                : null;

            return (
              <div
                key={idx}
                className="flex items-start justify-between gap-3.5 rounded-[14px] border border-line bg-paper/75 px-4 py-3.5 transition-colors hover:border-ink/25 hover:bg-paper"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-medium ${
                      idx === 0
                        ? "border-amber/45 bg-amber/20 text-ink"
                        : "border-line bg-surface text-muted"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14.5px] leading-snug font-medium text-ink">{title}</p>
                    {description && (
                      <p className="mt-1 text-[13px] leading-relaxed text-ink-2">{description}</p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {impact && (
                    <Badge variant="green" size="sm" className="font-mono">
                      {impact}
                    </Badge>
                  )}
                  {priority && (
                    <Badge
                      variant={idx === 0 ? "amber" : "neutral"}
                      size="sm"
                      className="hidden sm:inline-flex"
                    >
                      {priority}
                    </Badge>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-[14px] border border-dashed border-line bg-paper/60 px-6 py-8 text-center">
          <CheckCircle2 size={22} className="text-green" aria-hidden="true" />
          <p className="mt-2.5 text-[14.5px] font-medium text-ink">
            No pending improvement items
          </p>
          <p className="mt-1 text-[13px] text-muted">
            Paste a target job description during upload for role-specific suggestions.
          </p>
        </div>
      )}

      {list.length > 0 && (
        <div className="mt-auto pt-5 flex items-center gap-2 text-[12.5px] text-muted">
          <AlertCircle size={14} className="shrink-0 text-amber" aria-hidden="true" />
          <span>Recommendations generated directly from your resume analysis.</span>
        </div>
      )}
    </Card>
  );
}
