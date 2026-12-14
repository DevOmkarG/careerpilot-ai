import { ArrowUpRight, Briefcase, Compass } from "lucide-react";
import { Badge } from "../ui";
import SkillChip from "./SkillChip";
import { JOB_BOARDS } from "./jobBoards";

export default function JobCard({
  roleTitle,
  skills = [],
  primaryBoard = JOB_BOARDS[0],
  secondaryBoard = JOB_BOARDS[1],
}) {
  const matchedSkills = skills.slice(0, 3);
  const primaryUrl = primaryBoard.buildUrl(roleTitle);
  const secondaryUrl = secondaryBoard.buildUrl(roleTitle);

  return (
    <div className="flex h-full flex-col justify-between rounded-[18px] border border-line bg-surface p-6 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-ink/35 hover:shadow-[0_24px_45px_-28px_rgba(13,22,38,0.22)]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <Badge variant="neutral" size="sm" className="font-mono uppercase tracking-[0.06em]">
            {primaryBoard.name}
          </Badge>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
            External search
          </span>
        </div>

        <h3 className="mt-4 text-[17px] font-semibold leading-snug text-ink">{roleTitle}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-muted">
          <Compass size={13} className="shrink-0 text-brand" aria-hidden="true" />
          <span>Matched to your resume career paths</span>
        </p>

        {matchedSkills.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {matchedSkills.map((skill) => (
              <SkillChip key={skill} label={skill} className="px-2.5 py-1 text-[11.5px]" />
            ))}
          </div>
        )}

        <p className="mt-4 text-[13px] leading-relaxed text-ink-2">
          Search current openings for <span className="font-medium text-ink">{roleTitle}</span>{" "}
          directly on {primaryBoard.name} or {secondaryBoard.name}.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <a
          href={primaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-black"
        >
          <Briefcase size={14} aria-hidden="true" />
          <span>Search on {primaryBoard.name}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a
          href={secondaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full border border-line bg-paper px-4 py-1.5 text-[12.5px] font-medium text-ink-2 transition-colors hover:border-ink/40 hover:text-ink"
        >
          <span>Also search {secondaryBoard.name}</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
