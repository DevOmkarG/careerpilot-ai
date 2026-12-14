import { Card, Eyebrow } from "./ui";

export default function SummaryCard({ summary = "" }) {
  return (
    <Card padding="lg">
      <Eyebrow>AI summary</Eyebrow>
      <h2 className="mt-1.5 mb-5 font-serif text-[30px] leading-tight text-ink">
        Professional Summary
      </h2>
      <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-ink-2">{summary}</p>
    </Card>
  );
}
