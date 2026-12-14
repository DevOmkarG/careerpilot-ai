import { useEffect, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { Plus } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import ApplicationColumn from "../components/application/ApplicationColumn";
import { ApplicationCardView } from "../components/application/ApplicationCard";
import AddJobModal from "../components/application/AddJobModal";
import { api } from "../services/api";
import { Alert, Button, PageTitle, SkeletonCard } from "../components/ui";

const COLUMNS = ["Saved", "Applied", "Interview", "Offer"];

function normalizeStatus(status) {
  if (COLUMNS.includes(status)) return status;
  if (status === "Screening") return "Interview";
  return "Applied";
}

function emptyBoard() {
  return {
    Saved: [],
    Applied: [],
    Interview: [],
    Offer: [],
  };
}

export default function ApplicationTracker() {
  const [jobs, setJobs] = useState(emptyBoard);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [activeDrag, setActiveDrag] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor)
  );

  useEffect(() => {
    let active = true;
    async function loadJobs() {
      setLoading(true);
      try {
        const res = await api.get("/applications");
        if (!active) return;
        const grouped = emptyBoard();
        (Array.isArray(res.data) ? res.data : []).forEach((job) => {
          const col = normalizeStatus(job.status);
          grouped[col].push({ ...job, status: col });
        });
        setJobs(grouped);
      } catch (err) {
        console.error(err);
        if (active) setError("Could not load applications right now.");
      }
      if (active) setLoading(false);
    }
    loadJobs();
    return () => {
      active = false;
    };
  }, []);

  async function addJob(job) {
    setError("");
    setSaving(true);
    const targetColumn = normalizeStatus(job.status || "Saved");
    try {
      const payload = { ...job, status: targetColumn };
      const res = await api.post("/applications", payload);
      const created = res.data || payload;
      setJobs((prev) => ({
        ...prev,
        [targetColumn]: [created, ...prev[targetColumn]],
      }));
      setOpen(false);
    } catch (err) {
      console.error(err);
      setError("Failed to save application. Please try again.");
    }
    setSaving(false);
  }

  async function moveJob(id, from, to) {
    if (!id || from === to || !COLUMNS.includes(to)) return;

    const prevSnapshot = jobs;
    const source = [...(jobs[from] || [])];
    const destination = [...(jobs[to] || [])];
    const index = source.findIndex((j) => String(j._id || j.id) === String(id));
    if (index === -1) return;

    const [moved] = source.splice(index, 1);
    const updatedJob = { ...moved, status: to };
    destination.unshift(updatedJob);

    setJobs({
      ...jobs,
      [from]: source,
      [to]: destination,
    });

    try {
      await api.put(`/applications/${id}`, { status: to });
    } catch (err) {
      console.error(err);
      setJobs(prevSnapshot);
      setError("Could not update application status. Changes reverted.");
    }
  }

  async function deleteJob(id, column) {
    if (!id) return;
    if (!window.confirm("Remove this application from your board?")) return;

    const prevSnapshot = jobs;
    setJobs((prev) => ({
      ...prev,
      [column]: prev[column].filter((j) => String(j._id || j.id) !== String(id)),
    }));

    try {
      await api.delete(`/applications/${id}`);
    } catch (err) {
      console.error(err);
      setJobs(prevSnapshot);
      setError("Could not delete application. Please try again.");
    }
  }

  function handleDragStart(event) {
    const { active } = event;
    const job = active.data?.current?.job;
    const column = active.data?.current?.column;
    if (job) setActiveDrag({ job, column });
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    setActiveDrag(null);
    if (!over) return;

    const fromColumn = active.data?.current?.column;
    const toColumn = COLUMNS.includes(over.id)
      ? over.id
      : over.data?.current?.column;

    if (fromColumn && toColumn && fromColumn !== toColumn) {
      moveJob(active.id, fromColumn, toColumn);
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Applications"
          title={
            <>
              Every application, <em className="italic text-brand">one board.</em>
            </>
          }
          subtitle="Drag cards across stages or update status directly to keep your pipeline current."
          actions={
            <Button
              variant="blue"
              icon={<Plus size={17} />}
              onClick={() => setOpen(true)}
            >
              Add application
            </Button>
          }
        />

        {error && (
          <Alert tone="error" onDismiss={() => setError("")}>
            {error}
          </Alert>
        )}

        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {COLUMNS.map((col) => (
              <SkeletonCard key={col} lines={4} />
            ))}
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {COLUMNS.map((col) => (
                <ApplicationColumn
                  key={col}
                  title={col}
                  jobs={jobs[col]}
                  columns={COLUMNS}
                  onMove={moveJob}
                  onDelete={deleteJob}
                />
              ))}
            </div>

            <DragOverlay>
              {activeDrag ? (
                <div className="w-[280px]">
                  <ApplicationCardView
                    job={activeDrag.job}
                    currentColumn={activeDrag.column}
                    isDragging
                  />
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        )}

        <AddJobModal
          open={open}
          saving={saving}
          onClose={() => setOpen(false)}
          onSave={addJob}
        />
      </div>
    </DashboardLayout>
  );
}
