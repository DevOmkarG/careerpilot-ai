import { AlertTriangle, CheckCircle } from "lucide-react";
import { Card } from "./ui";

export default function InterviewCard({ status = "" }) {
  const ready = status.toLowerCase().includes("ready");

  return (
    <Card className="flex h-full flex-col justify-between">
      <div
        className={`flex items-center gap-2 text-[13px] font-medium ${
          ready ? "text-green" : "text-amber"
        }`}
      >
        {ready ? <CheckCircle size={17} /> : <AlertTriangle size={17} />}
        <span>Interview Status</span>
      </div>

      <h2 className="mt-6 font-serif text-[32px] leading-tight text-ink">{status}</h2>
    </Card>
  );
}
