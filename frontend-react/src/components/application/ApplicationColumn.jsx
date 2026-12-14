import { useDroppable } from "@dnd-kit/core";
import ApplicationCard from "./ApplicationCard";

export default function ApplicationColumn({ title, jobs = [], columns = [], onMove, onDelete }) {
  const { isOver, setNodeRef } = useDroppable({
    id: title,
  });

  return (
    <div
      ref={setNodeRef}
      className={`flex min-h-[420px] flex-col rounded-[18px] border p-4 transition-colors duration-150 ${
        isOver
          ? "border-brand bg-brand/5"
          : "border-line bg-paper-2/85"
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-2 px-0.5">
        <h2 className="text-[14px] font-semibold text-ink">{title}</h2>
        <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full border border-line bg-surface px-2 font-mono text-[11px] font-medium text-ink tabular-nums">
          {jobs.length}
        </span>
      </div>

      <div className="flex-1 space-y-3">
        {jobs.map((job) => (
          <ApplicationCard
            key={job._id || job.id}
            job={job}
            currentColumn={title}
            columns={columns}
            onMove={onMove}
            onDelete={onDelete}
          />
        ))}

        {jobs.length === 0 && (
          <div className="flex h-36 flex-col items-center justify-center rounded-[14px] border border-dashed border-line/90 bg-paper/50 px-4 text-center">
            <p className="text-[13px] text-muted">No applications in {title}</p>
          </div>
        )}
      </div>
    </div>
  );
}
