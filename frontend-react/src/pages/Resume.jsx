import { useNavigate } from "react-router-dom";
import { Check, Sparkles } from "lucide-react";
import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import { Button, Card, Eyebrow, PageTitle } from "../components/ui";

const optimizationItems = [
  "ATS Keyword Optimization",
  "Missing Skills Detection",
  "Resume Improvements",
  "AI Suggestions",
  "One Click Optimize",
];

export default function Resume() {
  const navigate = useNavigate();

  return (
    <WorkspaceLayout>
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

        <Card padding="lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-paper text-brand">
            <Sparkles size={19} aria-hidden="true" />
          </div>
          <Eyebrow className="mt-5">Capabilities</Eyebrow>
          <h2 className="mt-2 font-serif text-[34px] leading-tight text-ink">
            Resume Optimization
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

          <div className="mt-7 flex flex-wrap gap-3">
            <Button variant="dark" arrow onClick={() => navigate("/upload")}>
              Analyze a resume
            </Button>
            <Button variant="line" onClick={() => navigate("/dashboard")}>
              View latest report
            </Button>
          </div>
        </Card>
      </div>
    </WorkspaceLayout>
  );
}
