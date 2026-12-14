import { useState, useEffect } from "react";
import axios from "axios";
import { Plus } from "lucide-react";
import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import JobColumn from "../components/application/JobColumn";
import AddJobModal from "../components/application/AddJobModal";
import { Button, PageTitle } from "../components/ui";

const initialJobs = {
  Applied: [
    {
      id: crypto.randomUUID(),
      company: "Google",
      role: "Frontend Developer",
      location: "Bangalore",
      salary: "18 LPA",
      date: "12 Jul",
      sample: true,
    },
  ],
  Screening: [
    {
      id: crypto.randomUUID(),
      company: "Amazon",
      role: "SDE-1",
      location: "Hyderabad",
      salary: "22 LPA",
      date: "15 Jul",
      sample: true,
    },
  ],
  Interview: [],
  Offer: [],
  Rejected: [],
};

const API = "https://careerpilot-ai-skk5.onrender.com";

export default function ApplicationTracker() {
  const [jobs, setJobs] = useState(initialJobs);
  const [open, setOpen] = useState(false);

  async function addJob(job) {
    try {
      const res = await axios.post(`${API}/applications`, job);
      setJobs((prev) => ({
        ...prev,
        Applied: [...prev.Applied, res.data],
      }));
    } catch (err) {
      console.error(err);
    }
  }

  function moveJob(id, from, to) {
    if (from === to) return;
    const source = [...jobs[from]];
    const destination = [...jobs[to]];
    const index = source.findIndex((j) => j.id === id);
    if (index === -1) return;
    const [removed] = source.splice(index, 1);
    destination.push(removed);
    setJobs({ ...jobs, [from]: source, [to]: destination });
  }

  useEffect(() => {
    async function loadJobs() {
      try {
        const res = await axios.get(`${API}/applications`);
        const grouped = {
          Applied: [],
          Screening: [],
          Interview: [],
          Offer: [],
          Rejected: [],
        };
        res.data.forEach((job) => {
          const status = job.status || "Applied";
          if (grouped[status]) grouped[status].push(job);
        });
        setJobs(grouped);
      } catch (err) {
        console.error(err);
      }
    }
    loadJobs();
  }, []);

  const columns = Object.keys(jobs);

  return (
    <WorkspaceLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Pipeline"
          title={
            <>
              Application <em className="italic text-brand">Tracker.</em>
            </>
          }
          subtitle="Track every role from initial application through offer."
          actions={
            <Button
              variant="blue"
              icon={<Plus size={17} />}
              onClick={() => setOpen(true)}
            >
              Add Job
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {columns.map((col) => (
            <JobColumn
              key={col}
              title={col}
              jobs={jobs[col]}
              columns={columns}
              onMove={moveJob}
            />
          ))}
        </div>

        <AddJobModal
          open={open}
          onClose={() => setOpen(false)}
          onSave={(job) => {
            addJob(job);
            setOpen(false);
          }}
        />
      </div>
    </WorkspaceLayout>
  );
}
