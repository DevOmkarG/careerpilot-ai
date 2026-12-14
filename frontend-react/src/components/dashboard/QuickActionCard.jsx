import { ArrowUpRight } from "lucide-react";
import usePointerTilt from "./usePointerTilt";

export default function QuickActionCard({ title, description, icon: Icon, onClick }) {
  const { style, handlers } = usePointerTilt(2.4);

  return (
    <button
      type="button"
      onClick={onClick}
      style={style}
      {...handlers}
      className="group flex h-full w-full flex-col justify-between rounded-[18px] border border-line bg-surface p-6 text-left transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_20px_40px_-24px_rgba(13,22,38,0.18)] cursor-pointer"
    >
      <div className="flex w-full items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-line bg-paper text-ink">
          <Icon size={18} aria-hidden="true" />
        </div>
        <ArrowUpRight
          size={16}
          className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
          aria-hidden="true"
        />
      </div>
      <div className="mt-5">
        <h3 className="text-[15.5px] font-semibold text-ink">{title}</h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-2">{description}</p>
      </div>
    </button>
  );
}
