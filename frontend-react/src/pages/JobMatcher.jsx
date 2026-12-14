import { useState } from "react";
import axios from "axios";
import { Briefcase, Search, Sparkles } from "lucide-react";
import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import {
  Alert,
  Badge,
  Button,
  Card,
  Eyebrow,
  Field,
  PageTitle,
  ScoreRing,
  Textarea,
} from "../components/ui";

export default function JobMatcher() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleMatch() {
    if (!resume.trim() || !jobDescription.trim()) {
      setError("Please paste both your resume and the job description.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const res = await axios.post("https://careerpilot-ai-skk5.onrender.com/job-match", {
        resume,
        job_description: jobDescription,
      });
      setResult(res.data);
    } catch (err) {
      console.log(err);
      setError("Unable to match right now. Please try again.");
    }
    setLoading(false);
  }

  return (
    <WorkspaceLayout>
      <div className="space-y-8">
        <PageTitle
          badge="AI Job Matcher"
          title={
            <>
              Resume vs <em className="italic text-brand">job description.</em>
            </>
          }
          subtitle="Compare your resume text directly against a target role to spot missing keywords and fit."
        />

        {error && (
          <Alert tone="error" onDismiss={() => setError("")}>
            {error}
          </Alert>
        )}

        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <Field label="Resume" htmlFor="matcher-resume">
              <Textarea
                id="matcher-resume"
                rows={13}
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                placeholder="Paste your resume text…"
              />
            </Field>
          </Card>

          <Card>
            <Field label="Job Description" htmlFor="matcher-jd">
              <Textarea
                id="matcher-jd"
                rows={13}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description…"
              />
            </Field>
          </Card>
        </div>

        <div>
          <Button
            variant="blue"
            size="lg"
            arrow={!loading}
            disabled={loading}
            icon={<Search size={16} />}
            onClick={handleMatch}
          >
            {loading ? "Matching…" : "Match Resume"}
          </Button>
        </div>

        {result && (
          <div className="grid gap-5 md:grid-cols-3">
            <Card className="flex flex-col items-center justify-center text-center">
              <ScoreRing
                value={result.match_score ?? 0}
                suffix="%"
                label="Match Score"
                color="blue"
                size={120}
              />
            </Card>

            <Card>
              <div className="flex items-center gap-2.5">
                <Briefcase className="text-brand" size={18} aria-hidden="true" />
                <Eyebrow>Skill gaps</Eyebrow>
              </div>
              <h2 className="mt-2 font-serif text-[26px] leading-tight text-ink">
                Missing Skills
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {result.missing_skills?.length ? (
                  result.missing_skills.map((s, i) => (
                    <Badge key={i} variant="missing">
                      + {s}
                    </Badge>
                  ))
                ) : (
                  <p className="text-[14px] text-green">No missing skills found.</p>
                )}
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-2.5">
                <Sparkles className="text-amber" size={18} aria-hidden="true" />
                <Eyebrow>Next steps</Eyebrow>
              </div>
              <h2 className="mt-2 font-serif text-[26px] leading-tight text-ink">
                AI Suggestions
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-ink-2">
                {result.suggestions?.map((s, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
}
