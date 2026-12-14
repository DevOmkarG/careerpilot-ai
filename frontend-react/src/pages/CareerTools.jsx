import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  Compass,
  FileSignature,
  FileText,
  ScanSearch,
} from "lucide-react";
import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import { PageTitle } from "../components/ui";

const tools = [
  {
    title: "Resume Builder",
    desc: "Build and refine an ATS-ready resume.",
    icon: FileText,
    to: "/resume",
  },
  {
    title: "ATS Scanner",
    desc: "Check how well your resume parses.",
    icon: ScanSearch,
    to: "/resume",
  },
  {
    title: "Cover Letter",
    desc: "Generate a tailored cover letter in seconds.",
    icon: FileSignature,
    to: "/cover-letter",
  },
  {
    title: "Interview AI",
    desc: "Practice with an AI mock interviewer.",
    icon: Bot,
    to: "/interview",
  },
  {
    title: "Job Matcher",
    desc: "See how your resume matches a role.",
    icon: Briefcase,
    to: "/job-matcher",
  },
  {
    title: "Career Roadmap",
    desc: "Get a personalized growth plan.",
    icon: Compass,
    to: "/dashboard",
  },
];

export default function CareerTools() {
  const navigate = useNavigate();

  return (
    <WorkspaceLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Workspace"
          title={
            <>
              Career <em className="italic text-brand">Tools.</em>
            </>
          }
          subtitle="Everything you need for your job search, in one place."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.title}
                type="button"
                onClick={() => navigate(tool.to)}
                className="group rounded-[18px] border border-line bg-surface p-7 text-left transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_20px_40px_-24px_rgba(13,22,38,0.18)] cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-paper text-brand">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                    aria-hidden="true"
                  />
                </div>
                <h2 className="mt-5 font-serif text-[26px] leading-tight text-ink">
                  {tool.title}
                </h2>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">{tool.desc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </WorkspaceLayout>
  );
}
