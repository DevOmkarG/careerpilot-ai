import { useState } from "react";
import { Copy, Download, FileText, RefreshCw } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { generateCoverLetter } from "../services/api";
import {
  Alert,
  Button,
  Card,
  Eyebrow,
  Field,
  Input,
  PageTitle,
  Skeleton,
  Textarea,
} from "../components/ui";

function readStoredSummary() {
  try {
    const raw = localStorage.getItem("resumeAnalysis");
    return raw ? JSON.parse(raw)?.summary || "" : "";
  } catch {
    return "";
  }
}

export default function CoverLetter() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleGenerate() {
    if (!jobDescription.trim()) {
      setStatus({ tone: "error", text: "Please paste the job description first." });
      return;
    }

    setStatus(null);
    setLoading(true);
    try {
      const res = await generateCoverLetter({
        name: localStorage.getItem("name"),
        company,
        role,
        job_description: jobDescription,
        summary: readStoredSummary(),
      });
      const letter = res?.data?.cover_letter ?? res?.cover_letter ?? "";
      setCoverLetter(letter);
    } catch (err) {
      console.error(err);
      setStatus({ tone: "error", text: "Generation failed. Please try again." });
    }
    setLoading(false);
  }

  function copyLetter() {
    if (!coverLetter) return;
    navigator.clipboard.writeText(coverLetter);
    setStatus({ tone: "success", text: "Cover letter copied to clipboard." });
    setTimeout(() => setStatus(null), 2500);
  }

  function downloadLetter() {
    if (!coverLetter) return;
    const blob = new Blob([coverLetter], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "CoverLetter.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Cover Letter"
          title={
            <>
              Write a tailored <em className="italic text-brand">cover letter.</em>
            </>
          }
          subtitle="Recruiter-ready cover letters aligned to the role and job description."
        />

        {status && (
          <Alert tone={status.tone} onDismiss={() => setStatus(null)}>
            {status.text}
          </Alert>
        )}

        <div className="grid gap-6 xl:grid-cols-2">
          <Card padding="lg">
            <Eyebrow>Role inputs</Eyebrow>
            <h2 className="mt-1.5 mb-6 font-serif text-[30px] leading-tight text-ink">
              Details
            </h2>

            <div className="space-y-4">
              <Field label="Company name" htmlFor="cl-company">
                <Input
                  id="cl-company"
                  placeholder="e.g. Stripe"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </Field>
              <Field label="Job role" htmlFor="cl-role">
                <Input
                  id="cl-role"
                  placeholder="e.g. Frontend Engineer"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </Field>
              <Field label="Job description" htmlFor="cl-jd">
                <Textarea
                  id="cl-jd"
                  rows={10}
                  placeholder="Paste the job description…"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                />
              </Field>
              <Button
                variant="blue"
                size="lg"
                arrow={!loading}
                disabled={loading}
                onClick={handleGenerate}
                className="w-full"
              >
                {loading ? "Generating…" : "Generate cover letter"}
              </Button>
            </div>
          </Card>

          <Card padding="lg" className="flex flex-col">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <Eyebrow>Output</Eyebrow>
                <h2 className="mt-1.5 font-serif text-[30px] leading-tight text-ink">
                  Generated letter
                </h2>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={copyLetter}
                  disabled={!coverLetter}
                  aria-label="Copy cover letter"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-paper-2 disabled:opacity-40 cursor-pointer"
                >
                  <Copy size={16} />
                </button>
                <button
                  type="button"
                  onClick={downloadLetter}
                  disabled={!coverLetter}
                  aria-label="Download cover letter"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-paper-2 disabled:opacity-40 cursor-pointer"
                >
                  <Download size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={loading}
                  aria-label="Regenerate cover letter"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-paper-2 disabled:opacity-40 cursor-pointer"
                >
                  <RefreshCw size={16} />
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-[460px] overflow-y-auto whitespace-pre-wrap rounded-[14px] border border-line bg-paper p-6 text-[14.5px] leading-[1.75] text-ink-2">
              {loading ? (
                <div className="space-y-3">
                  <Skeleton className="h-4 w-2/5" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                  <Skeleton className="mt-4 h-4 w-full" />
                  <Skeleton className="h-4 w-11/12" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ) : coverLetter ? (
                coverLetter
              ) : (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center text-muted">
                  <FileText size={38} className="text-muted/60" aria-hidden="true" />
                  <p className="mt-4 text-[14.5px]">Your tailored cover letter will appear here.</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
