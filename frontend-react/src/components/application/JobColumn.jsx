import JobCard from "./JobCard";
import { Badge, Card } from "../ui";

export default function JobColumn({ title, jobs, columns, onMove }) {
  return (
    <Card padding="sm" className="flex min-h-[520px] flex-col">
      <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
        <h2 className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-ink">
          {title}
        </h2>
        <Badge variant="neutral" size="sm">
          {jobs.length}
        </Badge>
      </div>

      <div className="flex-1 space-y-3">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            currentColumn={title}
            columns={columns}
            onMove={onMove}
          />
        ))}

        {jobs.length === 0 && (
          <p className="py-10 text-center text-[13px] text-muted">No jobs here yet</p>
        )}
      </div>
    </Card>
  );
}
