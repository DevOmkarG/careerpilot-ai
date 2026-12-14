import { Badge, Card, Eyebrow, ProgressBar } from "../ui";

function extractBackendBreakdown(data) {
  const source = data?.score_breakdown || {};
  const candidates = [
    { key: "keyword_match", label: "Keyword match" },
    { key: "formatting", label: "Formatting" },
    { key: "readability", label: "Readability" },
    { key: "impact", label: "Impact & numbers" },
  ];

  const available = candidates
    .map((item) => {
      const val =
        typeof source[item.key] === "number"
          ? source[item.key]
          : typeof data?.[item.key] === "number"
          ? data[item.key]
          : null;
      return val === null ? null : { ...item, value: val };
    })
    .filter(Boolean);

  return available;
}

export default function ScoreBreakdown({ data }) {
  const breakdownItems = extractBackendBreakdown(data);
  const hasDetailedBreakdown = breakdownItems.length > 0;

  let lowestKey = null;
  if (hasDetailedBreakdown) {
    let minVal = Infinity;
    for (const item of breakdownItems) {
      if (item.value < minVal) {
        minVal = item.value;
        lowestKey = item.key;
      }
    }
  }

  const atsScore = typeof data?.ats_score === "number" ? data.ats_score : null;
  const confidenceScore =
    typeof data?.confidence_score === "number" ? data.confidence_score : null;
  const detectedCount = Array.isArray(data?.skills_detected)
    ? data.skills_detected.length
    : 0;
  const missingCount = Array.isArray(data?.missing_skills)
    ? data.missing_skills.length
    : 0;

  return (
    <Card className="flex h-full flex-col justify-between">
      <div>
        <Eyebrow>Score breakdown</Eyebrow>
        <h2 className="mt-2 font-serif text-[32px] leading-tight tracking-[-0.015em] text-ink">
          Where the points come from
        </h2>

        {hasDetailedBreakdown ? (
          <div className="mt-6 space-y-5">
            {breakdownItems.map((item) => {
              const isLowest = item.key === lowestKey;
              return (
                <div key={item.key} className="grid grid-cols-[minmax(130px,auto)_1fr_36px] items-center gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="truncate text-[14px] text-ink-2">{item.label}</span>
                    {isLowest && (
                      <Badge variant="amber" size="sm" className="font-mono text-[9.5px] uppercase tracking-[0.06em]">
                        Fix first
                      </Badge>
                    )}
                  </div>
                  <ProgressBar
                    value={item.value}
                    color={isLowest ? "amber" : "blue"}
                    height="h-2"
                  />
                  <span className="text-right font-mono text-[13px] font-medium text-ink tabular-nums">
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {atsScore !== null && (
              <div className="grid grid-cols-[minmax(145px,auto)_1fr_40px] items-center gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="truncate text-[14px] text-ink-2">ATS score</span>
                  {confidenceScore !== null && atsScore < confidenceScore && atsScore < 75 && (
                    <Badge variant="amber" size="sm" className="font-mono text-[9.5px] uppercase tracking-[0.06em]">
                      Fix first
                    </Badge>
                  )}
                </div>
                <ProgressBar
                  value={atsScore}
                  color={atsScore >= 70 ? "blue" : "amber"}
                  height="h-2"
                />
                <span className="text-right font-mono text-[13px] font-medium text-ink tabular-nums">
                  {atsScore}%
                </span>
              </div>
            )}

            {confidenceScore !== null && (
              <div className="grid grid-cols-[minmax(145px,auto)_1fr_40px] items-center gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="truncate text-[14px] text-ink-2">AI confidence</span>
                  {atsScore !== null && confidenceScore <= atsScore && confidenceScore < 75 && (
                    <Badge variant="amber" size="sm" className="font-mono text-[9.5px] uppercase tracking-[0.06em]">
                      Fix first
                    </Badge>
                  )}
                </div>
                <ProgressBar
                  value={confidenceScore}
                  color={confidenceScore >= 70 ? "green" : "amber"}
                  height="h-2"
                />
                <span className="text-right font-mono text-[13px] font-medium text-ink tabular-nums">
                  {confidenceScore}%
                </span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-3">
              <div className="rounded-[12px] border border-line bg-paper px-3.5 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  Skills found
                </p>
                <p className="mt-1 font-serif text-[26px] leading-none text-ink tabular-nums">
                  {detectedCount}
                </p>
              </div>
              <div className="rounded-[12px] border border-line bg-paper px-3.5 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  Skill gaps
                </p>
                <p className="mt-1 font-serif text-[26px] leading-none text-ink tabular-nums">
                  {missingCount}
                </p>
              </div>
              <div className="col-span-2 rounded-[12px] border border-line bg-paper px-3.5 py-3 sm:col-span-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  Resume level
                </p>
                <p className="mt-1 truncate text-[15px] font-medium text-ink">
                  {data?.resume_level || "Not rated"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {!hasDetailedBreakdown && (
        <p className="mt-6 border-t border-line pt-4 text-[12.5px] text-muted">
          Showing verified metrics returned by the analysis API. Category sub-scores
          (keyword match, formatting, readability, impact) appear when provided by the backend.
        </p>
      )}
    </Card>
  );
}
