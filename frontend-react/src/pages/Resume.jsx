import { useNavigate } from "react-router-dom";
import { Check, FileSearch, Sparkles } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { Badge, Button, Card, EmptyState, Eyebrow, PageTitle, ScoreRing } from "../components/ui";
import SkillChip from "../components/dashboard/SkillChip";

const optimizationItems = [
  "ATS Keyword Optimization",
  "Missing Skills Detection",
  "Resume Improvements",
  "AI Suggestions",
  "One Click Optimize",
];

function readStoredAnalysis() {
  try {
    const raw = localStorage.getItem("resumeAnalysis");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function Resume() {
  const navigate = useNavigate();
  const analysis = readStoredAnalysis();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Resume toolkit"
          title={
            <>
              Resume <em className="italic text-brand">Optimizer.</em>
            </>
          }
          subtitle="Improve your resume using AI recommendations and keyword coverage checks."
          actions={
            <Button variant="blue" arrow onClick={() => navigate("/upload")}>
              Upload &amp; analyze
            </Button>
          }
        />

        {analysis ? (
          <Card padding="lg">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Eyebrow>Latest analyzed resume</Eyebrow>
                  {analysis.resume_level && (
                    <Badge variant="neutral" size="sm">
                      {analysis.resume_level}
                    </Badge>
                  )}
                </div>
                <h2 className="mt-2 font-serif text-[32px] leading-tight text-ink">
                  {analysis.filename || "Your resume"}
                </h2>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-2">
                  {analysis.summary ||
                    "Review your latest optimization suggestions and missing skills."}
                </p>

                {Array.isArray(analysis.missing_skills) && analysis.missing_skills.length > 0 && (
                  <div className="mt-5">
                    <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                      Top skills to consider adding
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {analysis.missing_skills.slice(0, 6).map((skill, idx) => (
                        <SkillChip key={`${skill}-${idx}`} label={skill} variant="missing" />
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button variant="dark" arrow onClick={() => navigate("/upload")}>
                    Analyze updated file
                  </Button>
                  <Button variant="line" onClick={() => navigate("/dashboard")}>
                    Open full report
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-center rounded-[16px] border border-line bg-paper p-6">
                <ScoreRing
                  value={analysis.ats_score ?? 0}
                  suffix="%"
                  label="ATS score"
                  color="blue"
                  size={118}
                />
              </div>
            </div>
          </Card>
        ) : (
          <EmptyState
            icon={<FileSearch size={22} />}
            title="No resume uploaded yet"
            description="Upload a PDF resume to inspect keyword gaps, ATS readability, and tailored suggestions."
            actionLabel="Analyze a resume"
            actionTo="/upload"
          />
        )}

        <Card padding="lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-paper text-brand">
            <Sparkles size={19} aria-hidden="true" />
          </div>
          <Eyebrow className="mt-5">Capabilities</Eyebrow>
          <h2 className="mt-2 font-serif text-[32px] leading-tight text-ink">
            What the optimizer checks
          </h2>
          <p className="mt-2 max-w-xl text-[15px] text-ink-2">
            Upload a resume to unlock targeted improvements across formatting, impact metrics, and
            role-specific keywords.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {optimizationItems.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-[12px] border border-line bg-paper px-4 py-3 text-[14.5px] text-ink"
              >
                <Check size={15} className="shrink-0 text-green" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </DashboardLayout>
  );
}
