import { useLocation, useNavigate } from "react-router-dom";
import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import { exportResumeReport } from "../utils/exportPDF";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Eyebrow,
  Reveal,
  ScoreRing,
} from "../components/ui";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Download,
  FileSearch,
  Rocket,
  Share2,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

function Sparkline({ data = [], height = 56 }) {
  if (!data.length) return null;
  const w = 320;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const points = data.map((d, i) => {
    const x = (i / Math.max(data.length - 1, 1)) * w;
    const y = height - ((d - min) / span) * height;
    return [x, y];
  });
  const last = points[points.length - 1];

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="h-14 w-full overflow-visible">
      <polyline
        points={points.map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke="var(--blue)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={last[0]} cy={last[1]} r="4" fill="var(--blue)" />
    </svg>
  );
}

function readStoredAnalysis() {
  try {
    const storedData = localStorage.getItem("resumeAnalysis");
    return storedData ? JSON.parse(storedData) : null;
  } catch {
    return null;
  }
}

export default function Dashboard() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const dashboardData = state || readStoredAnalysis();

  if (!dashboardData) {
    return (
      <WorkspaceLayout>
        <div className="py-12">
          <EmptyState
            icon={<FileSearch size={22} />}
            title="No analysis yet"
            description="Upload your resume to see your ATS score, missing skills, and tailored insights here."
            actionLabel="Upload resume"
            actionTo="/upload"
          />
        </div>
      </WorkspaceLayout>
    );
  }

  const trend =
    dashboardData.score_trend && dashboardData.score_trend.length
      ? dashboardData.score_trend
      : [dashboardData.ats_score ?? 0].filter(Boolean);

  const isReady =
    typeof dashboardData.confidence_score === "number" &&
    dashboardData.confidence_score >= 70;

  const quickActions = [
    {
      title: "Export report",
      desc: "Download the full ATS breakdown as a PDF.",
      icon: Download,
      onClick: () => exportResumeReport(dashboardData),
    },
    {
      title: "Job matcher",
      desc: "Compare your resume against specific job descriptions.",
      icon: Briefcase,
      onClick: () => navigate("/job-matcher"),
    },
    {
      title: "Ask AI copilot",
      desc: "Open CareerPilot's assistant for follow-ups.",
      icon: Bot,
      onClick: () => navigate("/copilot"),
    },
    {
      title: "Analyze another resume",
      desc: "Upload a new file to compare scores.",
      icon: Rocket,
      onClick: () => navigate("/upload"),
    },
  ];

  return (
    <WorkspaceLayout>
      <div className="space-y-8">
        {/* HERO OVERVIEW */}
        <Reveal>
          <Card padding="none" className="overflow-hidden">
            <div className="grid gap-8 p-6 sm:p-8 xl:grid-cols-[1.15fr_1fr] xl:items-center">
              <div>
                <Eyebrow dot>Analysis complete</Eyebrow>
                <h1 className="mt-4 font-serif text-[38px] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[48px]">
                  Your resume, <em className="italic text-brand">instrument-checked.</em>
                </h1>
                <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-ink-2">
                  Here&apos;s where{" "}
                  <span className="font-medium text-ink">
                    {dashboardData.filename ?? "your resume"}
                  </span>{" "}
                  stands right now — ATS readability, hiring-manager confidence, and what to fix
                  next.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button
                    variant="blue"
                    icon={<Download size={16} />}
                    onClick={() => exportResumeReport(dashboardData)}
                  >
                    Export report
                  </Button>
                  <Button
                    variant="line"
                    icon={<Share2 size={16} />}
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: "CareerPilot ATS Score",
                          text: `ATS Score: ${dashboardData.ats_score ?? 0}%`,
                        }).catch(() => {});
                      }
                    }}
                  >
                    Share
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-8 rounded-[16px] border border-line bg-paper p-6 sm:p-8">
                <ScoreRing
                  value={dashboardData.ats_score ?? 0}
                  suffix="%"
                  label="ATS score"
                  color="blue"
                  size={120}
                />
                <ScoreRing
                  value={dashboardData.confidence_score ?? 0}
                  suffix="%"
                  label="Confidence"
                  color="green"
                  size={120}
                />
                <div className="flex flex-col items-center gap-2.5">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full border ${
                      isReady
                        ? "border-green/30 bg-green/10 text-green"
                        : "border-amber/35 bg-amber/15 text-amber"
                    }`}
                  >
                    {isReady ? <ShieldCheck size={24} /> : <ShieldAlert size={24} />}
                  </div>
                  <p className="max-w-[9rem] text-center text-[12.5px] leading-snug text-ink-2">
                    {dashboardData.interview_readiness ?? "Readiness pending"}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* SUMMARY + DETAILS */}
        <div className="grid gap-6 xl:grid-cols-12">
          <div className="xl:col-span-8">
            <Card className="h-full">
              <Eyebrow>AI summary</Eyebrow>
              <h2 className="mt-2 font-serif text-[32px] leading-tight tracking-[-0.015em] text-ink">
                Professional summary
              </h2>
              <p className="mt-1 text-[14px] text-muted">Generated from your resume content.</p>
              <p className="mt-5 text-[15.5px] leading-[1.75] text-ink-2">
                {dashboardData.summary}
              </p>

              {trend.length > 1 && (
                <div className="mt-8 border-t border-line pt-6">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                    <TrendingUp size={14} className="text-brand" />
                    <span>Score trend across analyses</span>
                  </div>
                  <Sparkline data={trend} />
                </div>
              )}
            </Card>
          </div>

          <div className="xl:col-span-4">
            <Card className="flex h-full flex-col justify-between">
              <div>
                <Eyebrow>Metadata</Eyebrow>
                <h2 className="mt-2 font-serif text-[32px] leading-tight tracking-[-0.015em] text-ink">
                  Resume details
                </h2>

                <div className="mt-6 space-y-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                      File
                    </p>
                    <p className="mt-1 truncate text-[15px] font-medium text-ink">
                      {dashboardData.filename}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="rounded-[12px] border border-line bg-paper p-4">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                        Characters
                      </p>
                      <p className="mt-1.5 font-serif text-[34px] leading-none text-ink tabular-nums">
                        {dashboardData.characters_found ?? 0}
                      </p>
                    </div>
                    <div className="rounded-[12px] border border-line bg-paper p-4">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                        Skills found
                      </p>
                      <p className="mt-1.5 font-serif text-[34px] leading-none text-green tabular-nums">
                        {dashboardData.skills_detected?.length ?? 0}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[13.5px] text-muted">
                <span>Analyzed</span>
                <span className="font-medium text-ink">Today</span>
              </div>
            </Card>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div>
          <div className="mb-5">
            <Eyebrow>Workspace</Eyebrow>
            <h2 className="mt-1.5 font-serif text-[32px] leading-tight tracking-[-0.015em] text-ink">
              Quick actions
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.title}
                  type="button"
                  onClick={action.onClick}
                  className="group rounded-[18px] border border-line bg-surface p-6 text-left transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_20px_40px_-24px_rgba(13,22,38,0.18)] cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-line bg-paper text-ink">
                      <Icon size={18} />
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                    />
                  </div>
                  <h3 className="mt-5 text-[15.5px] font-semibold text-ink">{action.title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-2">{action.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* SKILLS */}
        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <Eyebrow>Strong points</Eyebrow>
                <h2 className="mt-1.5 font-serif text-[30px] leading-tight text-ink">
                  Skills detected
                </h2>
                <p className="mt-1 text-[14px] text-muted">
                  Technologies found in your resume.
                </p>
              </div>
              <Badge variant="green">{dashboardData.skills_detected?.length ?? 0}</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              {dashboardData.skills_detected?.length ? (
                dashboardData.skills_detected.map((skill, i) => (
                  <Badge key={i} variant="green">
                    {skill}
                  </Badge>
                ))
              ) : (
                <p className="text-[14px] text-muted">No skills detected yet.</p>
              )}
            </div>
          </Card>

          <Card>
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <Eyebrow>Skill gaps</Eyebrow>
                <h2 className="mt-1.5 font-serif text-[30px] leading-tight text-ink">
                  Missing skills
                </h2>
                <p className="mt-1 text-[14px] text-muted">
                  Add these if you&apos;ve worked with them.
                </p>
              </div>
              <Badge variant="blue">{dashboardData.missing_skills?.length ?? 0}</Badge>
            </div>
            {dashboardData.missing_skills?.length ? (
              <div className="flex flex-wrap gap-2">
                {dashboardData.missing_skills.map((skill, i) => (
                  <Badge key={i} variant="missing">
                    + {skill}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-[14px] font-medium text-green">
                Nothing missing — full coverage.
              </p>
            )}
          </Card>
        </div>

        {/* RECOMMENDATIONS */}
        <Card>
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <Eyebrow>Priority order</Eyebrow>
              <h2 className="mt-1.5 font-serif text-[32px] leading-tight text-ink">
                AI recommendations
              </h2>
              <p className="mt-1 text-[14px] text-muted">
                Highest-impact fixes, in the order to tackle them.
              </p>
            </div>
            <Badge variant="amber">{dashboardData.suggestions?.length ?? 0}</Badge>
          </div>

          <div className="space-y-3">
            {dashboardData.suggestions?.slice(0, 5).map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-[14px] border border-line bg-paper p-4 sm:p-5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-amber/40 bg-amber/20 font-mono text-[12px] font-medium text-ink">
                  {i + 1}
                </span>
                <p className="text-[15px] leading-relaxed text-ink-2">{item}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* CAREER PATHS */}
        <Card>
          <Eyebrow>Next roles</Eyebrow>
          <h2 className="mt-1.5 font-serif text-[32px] leading-tight text-ink">Career paths</h2>
          <p className="mt-1 mb-6 text-[14px] text-muted">
            Roles that best match your resume.
          </p>

          <div className="space-y-3">
            {dashboardData.career_paths?.map((career, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-4 rounded-[14px] border border-line bg-paper p-4 sm:p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-line bg-surface text-brand">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <h3 className="text-[15.5px] font-semibold text-ink">{career}</h3>
                    <p className="text-[13px] text-muted">Matched by AI confidence</p>
                  </div>
                </div>
                <ArrowUpRight size={17} className="shrink-0 text-muted" />
              </div>
            ))}
          </div>
        </Card>

        {/* BOTTOM CTA */}
        <Card variant="paper" className="p-7 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 xl:flex-row xl:items-center">
            <div>
              <Eyebrow>Next iteration</Eyebrow>
              <h2 className="mt-2 max-w-xl font-serif text-[36px] leading-[1.04] tracking-[-0.02em] text-ink sm:text-[44px]">
                Land more interviews with a <em className="italic text-brand">sharper resume.</em>
              </h2>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-2">
                Fix what&apos;s holding your score back, close the skills gap, and re-check your
                progress any time.
              </p>
            </div>

            <div className="flex w-full flex-wrap gap-3 xl:w-auto">
              <Button variant="blue" arrow onClick={() => navigate("/upload")}>
                Analyze another resume
              </Button>
              <Button variant="line" onClick={() => exportResumeReport(dashboardData)}>
                Download report
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </WorkspaceLayout>
  );
}
