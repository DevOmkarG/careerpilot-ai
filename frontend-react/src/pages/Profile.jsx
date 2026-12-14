import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import { Award, Briefcase, Edit, FileText, Mail, Sparkles, User } from "lucide-react";
import { Badge, Button, Card, Eyebrow, PageTitle, StatCard } from "../components/ui";

export default function Profile() {
  const name = localStorage.getItem("name") || "Guest User";

  return (
    <WorkspaceLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Account"
          title={
            <>
              Your <em className="italic text-brand">Profile.</em>
            </>
          }
          subtitle="Manage your personal information and track overall progress."
        />

        {/* Header Card */}
        <Card padding="lg">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                <User size={28} aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-[32px] leading-tight text-ink">{name}</h2>
                <p className="mt-1 text-[14px] text-muted">CareerPilot Member</p>
              </div>
            </div>
            <Button variant="line" icon={<Edit size={16} />}>
              Edit Profile
            </Button>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={<Award size={18} />} title="Resume Analyses" value="12" />
          <StatCard icon={<Sparkles size={18} />} title="Best ATS Score" value="91%" />
          <StatCard icon={<Briefcase size={18} />} title="Skills Identified" value="18" />
          <StatCard icon={<FileText size={18} />} title="Career Matches" value="7" />
        </div>

        {/* Personal Info */}
        <Card padding="lg">
          <Eyebrow>Details</Eyebrow>
          <h2 className="mt-1.5 font-serif text-[30px] leading-tight text-ink">
            Personal Information
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                Full Name
              </p>
              <div className="mt-2 rounded-[12px] border border-line bg-paper px-4 py-3.5 text-[15px] text-ink">
                {name}
              </div>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                Email
              </p>
              <div className="mt-2 flex items-center gap-2.5 rounded-[12px] border border-line bg-paper px-4 py-3.5 text-[15px] text-ink">
                <Mail size={15} className="text-muted" aria-hidden="true" />
                <span>user@email.com</span>
              </div>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                Current Role
              </p>
              <div className="mt-2 rounded-[12px] border border-line bg-paper px-4 py-3.5 text-[15px] text-ink">
                Software Developer
              </div>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                Experience
              </p>
              <div className="mt-2 rounded-[12px] border border-line bg-paper px-4 py-3.5 text-[15px] text-ink">
                Fresher
              </div>
            </div>
          </div>
        </Card>

        {/* Achievements */}
        <Card padding="lg">
          <Eyebrow>Milestones</Eyebrow>
          <h2 className="mt-1.5 font-serif text-[30px] leading-tight text-ink">Achievements</h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {[
              "Uploaded 10+ Resumes",
              "Reached 90% ATS Score",
              "AI Resume Optimized",
              "Interview Ready",
              "Career Recommendations",
              "Professional Resume",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between gap-3 rounded-[14px] border border-line bg-paper p-4"
              >
                <div className="flex items-center gap-3">
                  <Award className="shrink-0 text-brand" size={18} aria-hidden="true" />
                  <span className="text-[14px] font-medium text-ink">{item}</span>
                </div>
                <Badge variant="green" size="sm">
                  Unlocked
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </WorkspaceLayout>
  );
}
