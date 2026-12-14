import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import { Badge, Select } from "../ui";

export function ApplicationCardView({
  job,
  currentColumn,
  columns = [],
  onMove,
  onDelete,
  isDragging = false,
  dragHandleProps = {},
  setNodeRef,
  style,
}) {
  const jobId = job._id || job.id;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group rounded-[14px] border border-line bg-surface p-4 transition-[box-shadow,border-color] duration-150 ${
        isDragging
          ? "rotate-[1.5deg] border-brand/40 shadow-[0_24px_45px_-18px_rgba(13,22,38,0.28)] opacity-95"
          : "shadow-[0_1px_2px_rgba(13,22,38,0.03)] hover:border-ink/30 hover:shadow-[0_14px_28px_-18px_rgba(13,22,38,0.18)]"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[14.5px] font-semibold leading-snug text-ink">
            {job.role || "Untitled role"}
          </h3>
          <p className="mt-0.5 truncate text-[13px] text-ink-2">
            {job.company || "Company"}
            {job.location ? ` · ${job.location}` : ""}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            aria-label={`Drag ${job.role || job.company}`}
            className="flex h-7 w-7 items-center justify-center rounded-[8px] text-muted transition-colors hover:bg-paper-2 hover:text-ink cursor-grab active:cursor-grabbing"
            {...dragHandleProps}
          >
            <GripVertical size={15} />
          </button>
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(jobId, currentColumn)}
              aria-label={`Delete ${job.role || job.company}`}
              className="flex h-7 w-7 items-center justify-center rounded-[8px] text-muted opacity-0 transition-opacity hover:bg-red-50 hover:text-red-700 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {job.source && (
          <Badge variant="neutral" size="sm">
            {job.source}
          </Badge>
        )}
        {job.salary && (
          <Badge variant="green" size="sm">
            {job.salary}
          </Badge>
        )}
        {job.date && (
          <Badge variant="surface" size="sm">
            {job.date}
          </Badge>
        )}
      </div>

      {onMove && columns.length > 0 && (
        <div className="mt-3.5 border-t border-line/70 pt-3">
          <Select
            aria-label={`Move ${job.role || job.company} status`}
            value={currentColumn}
            onChange={(e) => onMove(jobId, currentColumn, e.target.value)}
            className="min-h-[36px] bg-paper py-1.5 text-[12.5px]"
          >
            {columns.map((col) => (
              <option key={col} value={col}>
                {col}
              </option>
            ))}
          </Select>
        </div>
      )}
    </div>
  );
}

export default function ApplicationCard({ job, currentColumn, columns, onMove, onDelete }) {
  const jobId = job._id || job.id;
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: String(jobId),
    data: { job, column: currentColumn },
  });

  const style = transform
    ? {
        transform: CSS.Translate.toString(transform),
        opacity: isDragging ? 0.35 : 1,
      }
    : undefined;

  return (
    <ApplicationCardView
      job={job}
      currentColumn={currentColumn}
      columns={columns}
      onMove={onMove}
      onDelete={onDelete}
      setNodeRef={setNodeRef}
      style={style}
      dragHandleProps={{ ...attributes, ...listeners }}
    />
  );
}
