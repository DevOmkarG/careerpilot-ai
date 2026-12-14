import { Award } from "lucide-react";
import { Card, Eyebrow } from "./ui";

export default function ResumeLevelCard({ level = "Professional" }) {
  return (
    <Card padding="lg">
      <Award size={26} className="text-brand" aria-hidden="true" />
      <Eyebrow className="mt-5">Resume Level</Eyebrow>
      <h2 className="mt-2 font-serif text-[32px] leading-tight text-ink">{level}</h2>
    </Card>
  );
}
