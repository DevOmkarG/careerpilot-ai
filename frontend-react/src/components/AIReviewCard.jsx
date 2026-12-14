import { Bot } from "lucide-react";
import { Card, Eyebrow } from "./ui";

export default function AIReviewCard({ review = "" }) {
  return (
    <Card padding="lg">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-[12px] border border-line bg-paper text-brand">
          <Bot size={22} aria-hidden="true" />
        </div>
        <div>
          <Eyebrow>Review</Eyebrow>
          <h2 className="mt-1 font-serif text-[30px] leading-tight text-ink">
            AI Professional Review
          </h2>
        </div>
      </div>

      <div className="rounded-[14px] border border-line bg-paper p-6">
        <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-ink-2">
          {review}
        </p>
      </div>
    </Card>
  );
}
