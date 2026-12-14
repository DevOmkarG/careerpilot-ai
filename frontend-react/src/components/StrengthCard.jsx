import { BadgeCheck } from "lucide-react";
import { Card, Eyebrow } from "./ui";

export default function StrengthCard({ strengths = [] }) {
  return (
    <Card padding="lg">
      <div className="mb-6 flex items-center gap-3">
        <BadgeCheck className="text-green" size={20} aria-hidden="true" />
        <div>
          <Eyebrow>Strong points</Eyebrow>
          <h2 className="mt-1 font-serif text-[28px] leading-tight text-ink">Strengths</h2>
        </div>
      </div>

      <div className="space-y-3">
        {strengths.map((item, index) => (
          <div
            key={index}
            className="rounded-[12px] border border-green/25 bg-green/10 px-4 py-3 text-[14.5px] text-ink"
          >
            {item}
          </div>
        ))}
      </div>
    </Card>
  );
}
