import { useState } from "react";
import { Check, Download, Share2, ShieldAlert, ShieldCheck } from "lucide-react";
import { Button, Card, Eyebrow, ScoreRing } from "../ui";
import usePointerTilt from "./usePointerTilt";

export default function ScoreCard({ data, onExport }) {
  const [copiedShare, setCopiedShare] = useState(false);
  const { style, handlers } = usePointerTilt(2);

  const atsScore = typeof data.ats_score === "number" ? data.ats_score : 0;
  const confidenceScore =
    typeof data.confidence_score === "number" ? data.confidence_score : 0;
  const isReady = confidenceScore >= 70;
  const hasShareApi = typeof navigator !== "undefined" && typeof navigator.share === "function";

  async function handleShare() {
    const shareText = `CareerPilot AI Resume Analysis — ATS Score: ${atsScore}%, Confidence: ${confidenceScore}%`;
    if (hasShareApi) {
      try {
        await navigator.share({
          title: "CareerPilot ATS Score",
          text: shareText,
        });
        return;
      } catch {
        return;
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareText);
        setCopiedShare(true);
        setTimeout(() => setCopiedShare(false), 2200);
      } catch {
        // Ignore clipboard errors in restricted contexts
      }
    }
  }

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="grid gap-8 p-6 sm:p-8 xl:grid-cols-[1.15fr_1fr] xl:items-center">
        <div>
          <Eyebrow dot>Analysis complete</Eyebrow>
          <h1 className="mt-4 font-serif text-[38px] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[50px]">
            Your resume, <em className="italic text-brand">fully analyzed.</em>
          </h1>
          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-ink-2">
            Here&apos;s where{" "}
            <span className="font-medium text-ink">{data.filename ?? "your resume"}</span>{" "}
            stands right now — ATS readability, hiring-manager confidence, and what to fix next.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button variant="blue" icon={<Download size={16} />} onClick={onExport}>
              Export report
            </Button>

            {hasShareApi && (
              <Button
                variant="line"
                icon={copiedShare ? <Check size={16} /> : <Share2 size={16} />}
                onClick={handleShare}
              >
                {copiedShare ? "Copied" : "Share"}
              </Button>
            )}
          </div>
        </div>

        <div
          style={style}
          {...handlers}
          className="relative overflow-hidden rounded-[18px] border border-line bg-paper p-5 sm:p-7"
        >
          <div className="dashboard-scan-beam" aria-hidden="true" />

          <div className="relative z-10 flex flex-wrap items-center justify-around gap-6">
            <ScoreRing
              value={atsScore}
              suffix="%"
              label="ATS score"
              color="blue"
              size={122}
              delayMs={180}
            />
            <ScoreRing
              value={confidenceScore}
              suffix="%"
              label="Confidence"
              color="green"
              size={122}
              delayMs={320}
            />
          </div>

          <div
            className={`relative z-10 mt-6 flex items-start gap-3 rounded-[14px] border px-4 py-3.5 text-[13.5px] leading-relaxed ${
              isReady
                ? "border-green/25 bg-green/8 text-ink-2"
                : "border-amber/35 bg-amber/12 text-ink-2"
            }`}
          >
            {isReady ? (
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-green" aria-hidden="true" />
            ) : (
              <ShieldAlert size={18} className="mt-0.5 shrink-0 text-amber" aria-hidden="true" />
            )}
            <div className="min-w-0">
              {data.resume_level && (
                <span className="mr-2 inline-block font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                  {data.resume_level} ·
                </span>
              )}
              <span>
                {data.interview_readiness ||
                  "Upload with a job description to see detailed interview readiness."}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
