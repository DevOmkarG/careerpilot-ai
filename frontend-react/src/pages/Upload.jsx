import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UploadCloud, FileText, X } from "lucide-react";
import { uploadResume } from "../services/api";
import { Alert, Button, Card, Eyebrow, Field, Logo, Textarea } from "../components/ui";
import UpgradeModal from "../components/subscription/UpgradeModal";

export default function Upload() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");
  const [upgradeOpen, setUpgradeOpen] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
      setError("");
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError("Upload your resume first.");
      return;
    }

    try {
      setError("");
      setLoading(true);
      const data = await uploadResume(file, jobDescription);
      localStorage.setItem("resumeAnalysis", JSON.stringify(data));
      navigate("/dashboard", { state: data });
    } catch (err) {
      console.error(err);
      if (err.response?.status === 402) {
        setUpgradeOpen(true);
      } else if (err.response?.status === 401) {
        setError("Your session expired. Please log in again.");
        setTimeout(() => navigate("/login"), 900);
      } else {
        setError("Analysis failed. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-paper px-5 py-12 font-sans text-ink">
      <div className="mx-auto w-full max-w-[600px]">
        <div className="mb-8 flex items-center justify-between">
          <Link to="/dashboard" aria-label="Go to dashboard">
            <Logo />
          </Link>
          <Button to="/dashboard" variant="ghost" size="sm">
            Go to dashboard
          </Button>
        </div>

        <Card padding="lg">
          <Eyebrow>Step 1 of 1</Eyebrow>
          <h1 className="mt-2 font-serif text-[40px] leading-[1.04] tracking-[-0.02em] text-ink">
            File your <em className="italic text-brand">resume.</em>
          </h1>
          <p className="mt-2 text-[15px] text-ink-2">
            Drop in a PDF and optionally paste a job description for keyword matching.
          </p>

          {error && (
            <Alert tone="error" className="mt-5" onDismiss={() => setError("")}>
              {error}
            </Alert>
          )}

          <div
            onDrop={handleDrop}
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            className={`mt-6 rounded-[16px] border-2 border-dashed p-8 text-center transition-colors sm:p-10 ${
              dragActive
                ? "border-brand bg-brand/5"
                : "border-line bg-paper/60 hover:border-brand/50"
            }`}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface text-brand">
              <UploadCloud size={26} aria-hidden="true" />
            </div>

            <p className="mt-4 text-[14.5px] text-ink-2">Drag and drop your PDF here</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
              PDF · Text-based recommended
            </p>

            <div className="mt-5">
              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white transition-transform hover:-translate-y-[1px] hover:bg-black">
                <input
                  hidden
                  type="file"
                  accept=".pdf"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      setFile(e.target.files[0]);
                      setError("");
                    }
                  }}
                />
                <FileText size={15} aria-hidden="true" />
                Browse files
              </label>
            </div>

            {file && (
              <div className="mt-6 flex items-center justify-between gap-3 rounded-[12px] border border-green/30 bg-green/10 p-3.5 text-left">
                <div className="flex min-w-0 items-center gap-3">
                  <FileText size={17} className="shrink-0 text-green" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-medium text-ink">{file.name}</p>
                    <p className="text-[12px] text-muted">Ready for analysis</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  aria-label="Remove file"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            )}
          </div>

          <Field
            label="Job description (optional)"
            htmlFor="upload-jd"
            className="mt-6"
          >
            <Textarea
              id="upload-jd"
              rows={4}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description for a closer skills match…"
            />
          </Field>

          <Button
            variant="blue"
            size="lg"
            arrow={!loading}
            disabled={loading}
            onClick={handleAnalyze}
            className="mt-6 w-full"
          >
            {loading ? "Analyzing resume…" : "Analyze resume"}
          </Button>
        </Card>
      </div>

      <UpgradeModal open={upgradeOpen} onClose={() => setUpgradeOpen(false)} />
    </div>
  );
}
