import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Card, Eyebrow, Logo } from "./ui";

const steps = [
  "Extracting Resume…",
  "Detecting Technical Skills…",
  "Calculating ATS Score…",
  "Finding Missing Skills…",
  "Matching Career Paths…",
  "Generating AI Insights…",
  "Finalizing Report…",
];

export default function AIProcessing() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= steps.length - 1) return;
    const timer = setTimeout(() => {
      setIndex((i) => i + 1);
    }, 700);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-paper/95 px-5 backdrop-blur-sm">
      <Card padding="lg" className="w-full max-w-lg">
        <div className="flex flex-col items-center text-center">
          <Logo />
          <Eyebrow dot className="mt-6">
            Processing
          </Eyebrow>
          <h1 className="mt-2 font-serif text-[38px] leading-tight text-ink">
            Analyzing your <em className="italic text-brand">resume.</em>
          </h1>
        </div>

        <div className="mt-8 space-y-3">
          {steps.map((item, i) => {
            const done = i <= index;
            return (
              <div
                key={item}
                className={`flex items-center gap-3 rounded-[12px] border px-4 py-2.5 text-[14px] transition-colors ${
                  done
                    ? "border-green/30 bg-green/10 text-ink"
                    : "border-line bg-paper text-muted"
                }`}
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                  {done ? <Check size={14} className="text-green" /> : "•"}
                </span>
                <span>{item}</span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
