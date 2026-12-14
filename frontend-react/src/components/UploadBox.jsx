import { UploadCloud, FileText, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { uploadResume } from "../services/api";
import { useNavigate } from "react-router-dom";
import AIProcessing from "./AIProcessing";
import { Alert, Button, Card, Eyebrow } from "./ui";

export default function UploadBox() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");

  function handleFile(e) {
    if (!e.target.files.length) return;
    setFile(e.target.files[0]);
    setError("");
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files.length) {
      setFile(e.dataTransfer.files[0]);
      setError("");
    }
  }

  async function handleAnalyze() {
    if (!file) {
      setError("Select your resume first.");
      return;
    }
    try {
      setError("");
      setLoading(true);
      const data = await uploadResume(file);
      localStorage.setItem("resumeAnalysis", JSON.stringify(data));
      navigate("/dashboard", { state: data });
    } catch (err) {
      console.error(err);
      setError("Couldn't reach the server. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {loading && <AIProcessing />}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-3xl">
          <Card padding="lg">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-[14px] border border-line bg-paper text-brand">
                <Sparkles size={24} aria-hidden="true" />
              </div>
              <Eyebrow className="mt-5">Resume analyzer</Eyebrow>
              <h2 className="mt-2 font-serif text-[36px] leading-tight text-ink">
                AI resume analyzer
              </h2>
              <p className="mt-2 max-w-md text-[15px] text-ink-2">
                Upload your resume and CareerPilot will score your ATS match, skills, and career
                fit.
              </p>
            </div>

            {error && (
              <Alert tone="error" className="mt-6" onDismiss={() => setError("")}>
                {error}
              </Alert>
            )}

            <label
              onDrop={handleDrop}
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              className={`mt-7 block cursor-pointer rounded-[16px] border-2 border-dashed p-10 text-center transition-colors ${
                dragActive
                  ? "border-brand bg-brand/5"
                  : "border-line bg-paper/60 hover:border-brand/50"
              }`}
            >
              <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleFile} />
              <div className="flex flex-col items-center">
                <UploadCloud size={40} className="text-muted" aria-hidden="true" />
                <h3 className="mt-4 text-[16px] font-medium text-ink">
                  {file ? file.name : "Click or drop your resume here"}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  PDF · DOC · DOCX
                </p>
              </div>
            </label>

            {file && (
              <div className="mt-5 flex items-center justify-between rounded-[12px] border border-green/30 bg-green/10 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <FileText size={18} className="shrink-0 text-green" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-medium text-ink">{file.name}</p>
                    <p className="text-[12px] text-muted">Ready for analysis</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-ink cursor-pointer"
                  aria-label="Remove file"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            <Button
              variant="blue"
              size="lg"
              arrow={!loading}
              disabled={loading}
              onClick={handleAnalyze}
              className="mt-6 w-full"
            >
              {loading ? "CareerPilot is thinking…" : "Analyze with AI"}
            </Button>
          </Card>
        </div>
      </section>
    </>
  );
}
