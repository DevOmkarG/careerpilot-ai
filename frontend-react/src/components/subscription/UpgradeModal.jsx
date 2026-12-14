import { Check, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import Eyebrow from "../ui/Eyebrow";

const proFeatures = [
  "Unlimited resume analyses",
  "AI cover letter generator",
  "Unlimited job matching",
  "Mock interview simulator",
];

export default function UpgradeModal({ open, onClose }) {
  const navigate = useNavigate();

  return (
    <Modal open={open} onClose={onClose}>
      <div className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-amber/35 bg-amber/15 text-ink">
        <Sparkles size={18} className="text-amber" aria-hidden="true" />
      </div>

      <Eyebrow className="mt-5">Pro upgrade</Eyebrow>
      <h2 className="mt-2 font-serif text-[32px] leading-tight tracking-[-0.02em] text-ink">
        You&apos;ve used all 3 free analyses
      </h2>
      <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">
        Upgrade to Pro for unlimited resume analyses and the full CareerPilot toolkit.
      </p>

      <ul className="mt-6 space-y-2.5">
        {proFeatures.map((f) => (
          <li key={f} className="flex items-center gap-2.5 text-[14px] text-ink-2">
            <Check size={15} className="shrink-0 text-green" aria-hidden="true" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2">
        <Button
          variant="blue"
          arrow
          onClick={() => navigate("/settings?upgrade=1")}
          className="w-full"
        >
          Upgrade to Pro — ₹499/month
        </Button>
        <Button variant="ghost" onClick={onClose} className="w-full">
          Maybe later
        </Button>
      </div>
    </Modal>
  );
}
