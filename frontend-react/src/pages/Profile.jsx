import { useEffect, useState } from "react";
import { Award, Briefcase, ClipboardList, FileText, Sparkles, User } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { api } from "../services/api";
import { Badge, Button, Card, Eyebrow, PageTitle, StatCard } from "../components/ui";
import SkillChip from "../components/dashboard/SkillChip";

function readStoredAnalysis() {
  try {
    const raw = localStorage.getItem("resumeAnalysis");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function Profile() {
  const name = localStorage.getItem("name") || "CareerPilot Member";
  const role = localStorage.getItem("role") || "student";
  const analysis = readStoredAnalysis();

  const [usage, setUsage] = useState(null);
  const [applicationsCount, setApplicationsCount] = useState(null);

  useEffect(() => {
    let active = true;
    async function loadAccountSummary() {
      try {
        const [usageRes, appsRes] = await Promise.allSettled([
          api.get("/me/usage"),
          api.get("/applications"),
        ]);
        if (!active) return;
        if (usageRes.status === "fulfilled") {
          setUsage(usageRes.value.data);
        }
        if (appsRes.status === "fulfilled" && Array.isArray(appsRes.value.data)) {
          setApplicationsCount(appsRes.value.data.length);
        }
      } catch {
        // Gracefully keep null when unavailable
      }
    }
    loadAccountSummary();
    return () => {
      active = false;
    };
  }, []);

  const planLabel = usage?.plan === "pro" ? "Pro plan" : "Free plan";
  const analysesUsed = typeof usage?.used === "number" ? usage.used : "—";
  const atsScore = typeof analysis?.ats_score === "number" ? `${analysis.ats_score}%` : "—";
  const skillsDetected = Array.isArray(analysis?.skills_detected)
    ? analysis.skills_detected
    : [];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Account"
          title={
            <>
              Your <em className="italic text-brand">profile.</em>
            </>
          }
          subtitle="Your account summary, active plan, and latest resume snapshot."
          actions={
            <Button to="/settings" variant="line">
              Account settings
            </Button>
          }
        />

        <Card padding="lg">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                <User size={28} aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-serif text-[32px] leading-tight text-ink">{name}</h2>
                  <Badge variant={usage?.plan === "pro" ? "amber" : "neutral"} size="sm">
                    {planLabel}
                  </Badge>
                </div>
                <p className="mt-1 text-[14px] capitalize text-muted">
                  {role.replace("_", " ")} account
                </p>
              </div>
            </div>
            <Button to="/upload" variant="blue" arrow>
              Analyze resume
            </Button>
          </div>
        </Card>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={<Award size={18} />}
            title="Analyses used"
            value={analysesUsed}
            hint={usage?.plan === "pro" ? "Unlimited on Pro" : `of ${usage?.limit ?? 3} free`}
          />
          <StatCard
            icon={<Sparkles size={18} />}
            title="Latest ATS score"
            value={atsScore}
            hint={analysis?.filename || "No resume analyzed yet"}
          />
          <StatCard
            icon={<Briefcase size={18} />}
            title="Skills identified"
            value={analysis ? skillsDetected.length : "—"}
            hint={analysis?.resume_level || "Upload a resume to detect"}
          />
          <StatCard
            icon={<ClipboardList size={18} />}
            title="Tracked applications"
            value={applicationsCount !== null ? applicationsCount : "—"}
            hint="On your Kanban board"
          />
        </div>

        <Card padding="lg">
          <Eyebrow>Latest resume</Eyebrow>
          <h2 className="mt-1.5 font-serif text-[30px] leading-tight text-ink">
            Active analysis snapshot
          </h2>

          {analysis ? (
            <div className="mt-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-line bg-paper px-4 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText size={18} className="shrink-0 text-brand" aria-hidden="true" />
                  <span className="truncate text-[14.5px] font-medium text-ink">
                    {analysis.filename}
                  </span>
                </div>
                <Button to="/dashboard" variant="line" size="sm">
                  View report
                </Button>
              </div>

              {skillsDetected.length > 0 && (
                <div>
                  <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                    Detected skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skillsDetected.map((skill, idx) => (
                      <SkillChip key={`${skill}-${idx}`} label={skill} variant="found" />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="mt-3 text-[14.5px] text-muted">
              No resume analysis is stored in this session yet. Upload a resume to populate your
              profile snapshot.
            </p>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}
