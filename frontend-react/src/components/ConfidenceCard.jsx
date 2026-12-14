import { ShieldCheck } from "lucide-react";
import { Card, Eyebrow, ProgressBar } from "./ui";

export default function ConfidenceCard({ score = 0 }) {
  return (
    <Card padding="lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Eyebrow>Confidence</Eyebrow>
          <h2 className="mt-2 font-serif text-[48px] leading-none text-ink tabular-nums">
            {score}%
          </h2>
        </div>
        <ShieldCheck size={28} className="text-green" aria-hidden="true" />
      </div>

      <ProgressBar value={score} color="green" className="mt-6" />
    </Card>
  );
}
