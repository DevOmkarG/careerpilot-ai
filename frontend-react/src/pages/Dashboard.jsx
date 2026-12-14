import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Download,
  FileSearch,
  Rocket,
  TrendingUp,
} from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { exportResumeReport } from "../utils/exportPDF";
import { Badge, Button, Card, EmptyState, Eyebrow, Reveal } from "../components/ui";
import ScoreCard from "../components/dashboard/ScoreCard";
import ScoreBreakdown from "../components/dashboard/ScoreBreakdown";
import ImprovementCard from "../components/dashboard/ImprovementCard";
import SkillChip from "../components/dashboard/SkillChip";
import JobCard from "../components/dashboard/JobCard";
import { JOB_BOARDS } from "../components/dashboard/jobBoards";
import QuickActionCard from "../components/dashboard/QuickActionCard";
import CountUpNumber from "../components/dashboard/CountUpNumber";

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
  const [showAllSkills, setShowAllSkills] = useState(false);

  const dashboardData = state || readStoredAnalysis();

  if (!dashboardData) {
    return (
      <DashboardLayout>
        <div className="py-12">
          <EmptyState
            icon={<FileSearch size={22} />}
            title="No resume analysis yet"
            description="Upload your resume to unlock your ATS score, hiring-manager confidence, missing skills, and matched job searches."
            actionLabel="Analyze resume"
            actionTo="/upload"
          />
        </div>
      </DashboardLayout>
    );
  }

  const trend =
    dashboardData.score_trend && dashboardData.score_trend.length
      ? dashboardData.score_trend
      : [dashboardData.ats_score ?? 0].filter(Boolean);

  const skillsFound = Array.isArray(dashboardData.skills_detected)
    ? dashboardData.skills_detected
    : [];
  const visibleSkills = showAllSkills ? skillsFound : skillsFound.slice(0, 8);
  const hiddenSkillCount = Math.max(0, skillsFound.length - 8);

  const missingSkills = Array.isArray(dashboardData.missing_skills)
    ? dashboardData.missing_skills
    : [];

  const careerPaths = Array.isArray(dashboardData.career_paths)
    ? dashboardData.career_paths.filter(Boolean)
    : [];

  const primarySearchQuery = careerPaths[0] || skillsFound.slice(0, 3).join(" ") || "Software Developer";

  const quickActions = [
    {
      title: "Export report",
      description: "Download the full ATS breakdown as a PDF.",
      icon: Download,
      onClick: () => exportResumeReport(dashboardData),
    },
    {
      title: "Job matcher",
      description: "Compare your resume against specific job descriptions.",
      icon: Briefcase,
      onClick: () => navigate("/job-matcher"),
    },
    {
      title: "Ask AI copilot",
      description: "Open CareerPilot's assistant for follow-ups.",
      icon: Bot,
      onClick: () => navigate("/copilot"),
    },
    {
      title: "Analyze another resume",
      description: "Upload a new file to compare scores.",
      icon: Rocket,
      onClick: () => navigate("/upload"),
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* HERO OVERVIEW */}
        <Reveal>
          <ScoreCard
            data={dashboardData}
            onExport={() => exportResumeReport(dashboardData)}
          />
        </Reveal>

        {/* SCORE BREAKDOWN + FIX NEXT */}
        <div className="grid gap-6 xl:grid-cols-2">
          <Reveal delay={0.04}>
            <ScoreBreakdown data={dashboardData} />
          </Reveal>
          <Reveal delay={0.08}>
            <ImprovementCard suggestions={dashboardData.suggestions} />
          </Reveal>
        </div>

        {/* AI SUMMARY + METADATA */}
        <div className="grid gap-6 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <Card className="flex h-full flex-col justify-between">
              <div>
                <Eyebrow>AI summary</Eyebrow>
                <h2 className="mt-2 font-serif text-[32px] leading-tight tracking-[-0.015em] text-ink">
                  Professional summary
                </h2>
                <p className="mt-1 text-[13.5px] text-muted">
                  Generated from your resume content.
                </p>
                <p className="mt-5 text-[15.5px] leading-[1.75] text-ink-2">
                  {dashboardData.summary || "No summary was returned for this analysis."}
                </p>

                {Array.isArray(dashboardData.strengths) &&
                  dashboardData.strengths.length > 0 && (
                    <div className="mt-6 border-t border-line pt-5">
                      <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                        Detected strengths
                      </p>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {dashboardData.strengths.slice(0, 4).map((strength, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-[13.5px] leading-snug text-ink-2"
                          >
                            <CheckCircle2
                              size={15}
                              className="mt-0.5 shrink-0 text-green"
                              aria-hidden="true"
                            />
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>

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

          <div className="xl:col-span-5">
            <Card className="flex h-full flex-col justify-between">
              <div>
                <Eyebrow>Metadata</Eyebrow>
                <h2 className="mt-2 font-serif text-[32px] leading-tight tracking-[-0.015em] text-ink">
                  Resume details
                </h2>

                <div className="mt-6 grid grid-cols-2 gap-3.5">
                  <div className="rounded-[14px] border border-line bg-paper p-4 sm:p-5">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                      Characters
                    </p>
                    <p className="mt-2 font-serif text-[38px] leading-none text-ink tabular-nums">
                      <CountUpNumber value={dashboardData.characters_found ?? 0} />
                    </p>
                  </div>
                  <div className="rounded-[14px] border border-line bg-paper p-4 sm:p-5">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                      Skills found
                    </p>
                    <p className="mt-2 font-serif text-[38px] leading-none text-green tabular-nums">
                      <CountUpNumber value={skillsFound.length} />
                    </p>
                  </div>
                </div>

                {dashboardData.filename && (
                  <div className="mt-5 rounded-[12px] border border-line bg-paper/60 px-4 py-3">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                      Source file
                    </p>
                    <p className="mt-1 truncate text-[14px] font-medium text-ink">
                      {dashboardData.filename}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[13.5px] text-muted">
                <span>Analyzed</span>
                <span className="font-medium text-ink">
                  {dashboardData.resume_level ? `${dashboardData.resume_level} · Today` : "Today"}
                </span>
              </div>
            </Card>
          </div>
        </div>

        {/* SKILLS */}
        <Reveal>
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Eyebrow>Skills</Eyebrow>
              <div className="flex items-center gap-2">
                <Badge variant="green">{skillsFound.length} found</Badge>
                <Badge variant="blue">{missingSkills.length} gaps</Badge>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  Found in your resume
                </p>
                {skillsFound.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {visibleSkills.map((skill, idx) => (
                      <SkillChip key={`${skill}-${idx}`} label={skill} variant="found" />
                    ))}
                    {hiddenSkillCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowAllSkills((s) => !s)}
                        className="inline-flex items-center rounded-full border border-line bg-surface px-3.5 py-1.5 text-[12.5px] font-medium text-ink-2 transition-colors hover:border-ink/40 hover:text-ink cursor-pointer"
                      >
                        {showAllSkills ? "Show less" : `+${hiddenSkillCount} more`}
                      </button>
                    )}
                  </div>
                ) : (
                  <p className="text-[14px] text-muted">No technical skills detected yet.</p>
                )}
              </div>

              <div className="border-t border-line pt-5">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  Worth adding for your target roles
                </p>
                {missingSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {missingSkills.map((skill, idx) => (
                      <SkillChip key={`${skill}-${idx}`} label={skill} variant="missing" />
                    ))}
                  </div>
                ) : (
                  <p className="text-[14px] font-medium text-green">
                    Nothing missing — strong coverage for your detected profile.
                  </p>
                )}
              </div>
            </div>
          </Card>
        </Reveal>

        {/* JOBS FOR YOU */}
        <Reveal>
          <section aria-labelledby="jobs-for-you-heading" className="space-y-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>New · Jobs for you</Eyebrow>
                <h2
                  id="jobs-for-you-heading"
                  className="mt-2 font-serif text-[34px] leading-tight tracking-[-0.02em] text-ink sm:text-[40px]"
                >
                  Roles that fit this resume
                </h2>
              </div>
              <p className="max-w-xs text-[13px] leading-relaxed text-muted sm:text-right">
                Live job-board APIs are not connected. Cards open real external searches for your
                matched career paths.
              </p>
            </div>

            {careerPaths.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {careerPaths.slice(0, 3).map((roleTitle, idx) => (
                  <JobCard
                    key={roleTitle}
                    roleTitle={roleTitle}
                    skills={skillsFound}
                    primaryBoard={JOB_BOARDS[idx % JOB_BOARDS.length]}
                    secondaryBoard={JOB_BOARDS[(idx + 1) % JOB_BOARDS.length]}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<Briefcase size={22} />}
                title="No matched roles yet"
                description="Use Job Matcher to compare your resume against a specific job description, or re-upload with a role description."
                actionLabel="Open Job Matcher"
                actionTo="/job-matcher"
              />
            )}

            <div className="flex flex-wrap items-center gap-2.5 rounded-[16px] border border-line bg-surface px-4 py-3.5">
              <span className="mr-1 text-[13px] font-medium text-muted">Search on</span>
              {JOB_BOARDS.map((board) => (
                <a
                  key={board.id}
                  href={board.buildUrl(primarySearchQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-line bg-paper px-3.5 py-1 text-[12.5px] font-medium text-ink-2 transition-colors hover:border-ink/40 hover:bg-paper-2 hover:text-ink"
                >
                  <span>{board.name}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        </Reveal>

        {/* QUICK ACTIONS */}
        <section aria-labelledby="quick-actions-heading">
          <div className="mb-5">
            <Eyebrow>Workspace</Eyebrow>
            <h2
              id="quick-actions-heading"
              className="mt-1.5 font-serif text-[32px] leading-tight tracking-[-0.015em] text-ink"
            >
              Quick actions
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {quickActions.map((action) => (
              <QuickActionCard
                key={action.title}
                title={action.title}
                description={action.description}
                icon={action.icon}
                onClick={action.onClick}
              />
            ))}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <Card variant="paper" className="p-7 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 xl:flex-row xl:items-center">
            <div>
              <Eyebrow>Next iteration</Eyebrow>
              <h2 className="mt-2 max-w-xl font-serif text-[34px] leading-[1.04] tracking-[-0.02em] text-ink sm:text-[42px]">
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
    </DashboardLayout>
  );
}
