import { useEffect, useState } from "react";
import axios from "axios";
import { Clock3, Eye, Trash2, FileText } from "lucide-react";
import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Modal,
  PageTitle,
  Reveal,
  SkeletonCard,
} from "../components/ui";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  async function loadHistory() {
    try {
      const res = await axios.get("https://careerpilot-ai-skk5.onrender.com/history");
      setHistory(res.data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  }

  useEffect(() => {
    let active = true;
    async function fetchInitial() {
      try {
        const res = await axios.get("https://careerpilot-ai-skk5.onrender.com/history");
        if (active) setHistory(res.data);
      } catch (err) {
        console.log(err);
      }
      if (active) setLoading(false);
    }
    fetchInitial();
    return () => {
      active = false;
    };
  }, []);

  async function deleteResume(id) {
    if (!window.confirm("Delete this resume?")) return;
    await axios.delete(`https://careerpilot-ai-skk5.onrender.com/history/${id}`);
    loadHistory();
  }

  return (
    <WorkspaceLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Archive"
          title={
            <>
              Resume <em className="italic text-brand">History.</em>
            </>
          }
          subtitle="Previously analyzed resumes and their ATS scores."
          actions={
            <Button to="/upload" variant="blue" arrow>
              New analysis
            </Button>
          }
        />

        {loading ? (
          <div className="space-y-4">
            <SkeletonCard lines={2} />
            <SkeletonCard lines={2} />
            <SkeletonCard lines={2} />
          </div>
        ) : history.length === 0 ? (
          <EmptyState
            icon={<FileText size={22} />}
            title="No resume history yet"
            description="Analyze a resume to see your saved reports show up here."
            actionLabel="Analyze a resume"
            actionTo="/upload"
          />
        ) : (
          <div className="space-y-4">
            {history.map((item, index) => (
              <Reveal key={item._id} delay={Math.min(index * 0.05, 0.25)}>
                <Card className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <h2 className="truncate font-serif text-[26px] leading-tight text-ink">
                      {item.filename}
                    </h2>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <Badge variant="blue">ATS: {item.ats_score}%</Badge>
                      <Badge variant="neutral">
                        Skills: {item.skills_detected?.length ?? 0}
                      </Badge>
                      <span className="inline-flex items-center gap-1.5 text-[12.5px] text-muted">
                        <Clock3 size={13} aria-hidden="true" />
                        {item.created_at}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      aria-label={`Inspect ${item.filename}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-paper-2 cursor-pointer"
                    >
                      <Eye size={17} />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteResume(item._id)}
                      aria-label={`Delete ${item.filename}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-700 transition-colors hover:bg-red-100 cursor-pointer"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.filename}
        description={selected?.created_at}
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2.5">
              <Badge variant="blue">ATS Score: {selected.ats_score}%</Badge>
              <Badge variant="green">
                Skills Detected: {selected.skills_detected?.length ?? 0}
              </Badge>
            </div>
            {selected.summary && (
              <p className="text-[14.5px] leading-relaxed text-ink-2">{selected.summary}</p>
            )}
            {selected.skills_detected?.length > 0 && (
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  Skills
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selected.skills_detected.map((skill, idx) => (
                    <Badge key={idx} variant="surface" size="sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </WorkspaceLayout>
  );
}
