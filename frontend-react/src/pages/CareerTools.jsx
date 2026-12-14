import { useNavigate } from "react-router-dom";
import {
  Bot,
  Briefcase,
  ClipboardList,
  Compass,
  FileSignature,
  FileText,
  ScanSearch,
} from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { PageTitle } from "../components/ui";
import QuickActionCard from "../components/dashboard/QuickActionCard";

const tools = [
  {
    title: "Resume Optimizer",
    description: "Inspect your latest ATS analysis and missing skills.",
    icon: FileText,
    to: "/resume",
  },
  {
    title: "ATS Scanner",
    description: "Upload a PDF resume and run a fresh analysis.",
    icon: ScanSearch,
    to: "/upload",
  },
  {
    title: "Cover Letter",
    description: "Generate a tailored cover letter in seconds.",
    icon: FileSignature,
    to: "/cover-letter",
  },
  {
    title: "Interview AI",
    description: "Practice with an AI mock interviewer.",
    icon: Bot,
    to: "/interview",
  },
  {
    title: "Job Matcher",
    description: "Compare your resume directly against a role.",
    icon: Briefcase,
    to: "/job-matcher",
  },
  {
    title: "Application Tracker",
    description: "Manage saved, applied, interview, and offer stages.",
    icon: ClipboardList,
    to: "/applications",
  },
  {
    title: "AI Copilot",
    description: "Ask CareerPilot follow-up questions about your resume.",
    icon: Compass,
    to: "/copilot",
  },
];

export default function CareerTools() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Workspace"
          title={
            <>
              Career <em className="italic text-brand">tools.</em>
            </>
          }
          subtitle="Everything you need for your job search, in one place."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => (
            <QuickActionCard
              key={tool.title}
              title={tool.title}
              description={tool.description}
              icon={tool.icon}
              onClick={() => navigate(tool.to)}
            />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
