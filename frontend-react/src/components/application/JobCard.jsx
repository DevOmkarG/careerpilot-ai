import { BriefcaseBusiness, Calendar, IndianRupee, MapPin } from "lucide-react";
import { Badge, Select } from "../ui";

export default function JobCard({ job, currentColumn, columns, onMove }) {
  return (
    <div className="rounded-[14px] border border-line bg-paper p-4 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-[0_12px_24px_-16px_rgba(13,22,38,0.2)]">
      <div className="mb-3.5 flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-line bg-surface text-brand">
            <BriefcaseBusiness size={17} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-[14.5px] font-semibold text-ink">{job.company}</h3>
            <p className="truncate text-[12.5px] text-ink-2">{job.role}</p>
          </div>
        </div>
        {job.sample && (
          <Badge variant="surface" size="sm">
            Sample
          </Badge>
        )}
      </div>

      <div className="space-y-1.5 text-[12.5px] text-ink-2">
        {job.location && (
          <div className="flex items-center gap-2">
            <MapPin size={13} className="shrink-0 text-muted" aria-hidden="true" />
            <span className="truncate">{job.location}</span>
          </div>
        )}
        {job.salary && (
          <div className="flex items-center gap-2">
            <IndianRupee size={13} className="shrink-0 text-muted" aria-hidden="true" />
            <span className="truncate">{job.salary}</span>
          </div>
        )}
        {job.date && (
          <div className="flex items-center gap-2">
            <Calendar size={13} className="shrink-0 text-muted" aria-hidden="true" />
            <span className="truncate">{job.date}</span>
          </div>
        )}
      </div>

      <div className="mt-4">
        <Select
          aria-label={`Move ${job.company} status`}
          value={currentColumn}
          onChange={(e) => onMove(job.id, currentColumn, e.target.value)}
          className="py-2 text-[13px]"
        >
          {columns.map((col) => (
            <option key={col} value={col}>
              {col}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
