import { useState } from "react";
import axios from "axios";
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import {
  Alert,
  Button,
  Card,
  Eyebrow,
  Field,
  Input,
  PageTitle,
  ProgressBar,
  ScoreRing,
  Textarea,
} from "../components/ui";

const API = "https://careerpilot-ai-skk5.onrender.com";

export default function InterviewPage() {
  const [stage, setStage] = useState("setup");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState("");

  const [feedback, setFeedback] = useState(null);

  async function startInterview() {
    if (!role.trim()) {
      setError("Enter the role you're interviewing for.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(
        `${API}/interview`,
        { role },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setQuestions(res.data.questions || []);
      setAnswers(new Array((res.data.questions || []).length).fill(""));
      setCurrentIndex(0);
      setCurrentAnswer("");
      setStage("live");
    } catch (err) {
      console.error(err);
      setError("Couldn't generate questions. Try again.");
    }
    setLoading(false);
  }

  function goNext() {
    const updated = [...answers];
    updated[currentIndex] = currentAnswer;
    setAnswers(updated);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentAnswer(updated[currentIndex + 1] || "");
    } else {
      submitInterview(updated);
    }
  }

  function goBack() {
    const updated = [...answers];
    updated[currentIndex] = currentAnswer;
    setAnswers(updated);

    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setCurrentAnswer(updated[currentIndex - 1] || "");
    }
  }

  async function submitInterview(finalAnswers) {
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(
        `${API}/interview-feedback`,
        { role, questions, answers: finalAnswers },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setFeedback(res.data);
      setStage("results");
    } catch (err) {
      console.error(err);
      setError("Couldn't generate feedback. Try again.");
    }
    setLoading(false);
  }

  function restart() {
    setStage("setup");
    setRole("");
    setQuestions([]);
    setAnswers([]);
    setCurrentIndex(0);
    setCurrentAnswer("");
    setFeedback(null);
    setError("");
  }

  return (
    <WorkspaceLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Interview AI"
          title={
            <>
              Rehearse your <em className="italic text-brand">interview.</em>
            </>
          }
          subtitle="Practice mock interviews personalized to your resume and target role."
        />

        {error && (
          <Alert tone="error" onDismiss={() => setError("")} className="max-w-2xl">
            {error}
          </Alert>
        )}

        {/* SETUP */}
        {stage === "setup" && (
          <Card padding="lg" className="max-w-xl">
            <div className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-paper text-brand">
              <Bot size={20} aria-hidden="true" />
            </div>
            <Eyebrow className="mt-5">Setup</Eyebrow>
            <h2 className="mt-1.5 font-serif text-[32px] leading-tight text-ink">
              What role are you interviewing for?
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">
              We&apos;ll generate 10 questions based on this role and the skills detected in your
              most recently analyzed resume.
            </p>

            <Field label="Target role" htmlFor="interview-role" className="mt-6">
              <Input
                id="interview-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Frontend Developer, Data Analyst"
              />
            </Field>

            <Button
              variant="blue"
              size="lg"
              arrow={!loading}
              disabled={loading}
              onClick={startInterview}
              className="mt-6 w-full"
            >
              {loading ? "Generating questions…" : "Start mock interview"}
            </Button>
          </Card>
        )}

        {/* LIVE Q&A — chat-card layout matching the prototype */}
        {stage === "live" && questions.length > 0 && (
          <div className="max-w-2xl space-y-5">
            <ProgressBar
              value={currentIndex + 1}
              max={questions.length}
              label={`Progress (${currentIndex + 1} of ${questions.length})`}
              valueText={`${Math.round(((currentIndex + 1) / questions.length) * 100)}%`}
            />

            <Card padding="lg">
              <div className="flex items-center justify-between border-b border-line pb-3.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                <span>
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-[7px] w-[7px] rounded-full bg-red-600 animate-pulse"
                    aria-hidden="true"
                  />
                  Practising
                </span>
              </div>

              <p className="mt-5 font-serif text-[28px] leading-[1.15] tracking-[-0.015em] text-ink">
                {questions[currentIndex]}
              </p>

              <div className="mt-5">
                <Textarea
                  rows={7}
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  placeholder="Type your answer as you'd say it out loud…"
                  className="bg-paper"
                />
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <Button
                  variant="line"
                  icon={<ArrowLeft size={15} />}
                  onClick={goBack}
                  disabled={currentIndex === 0}
                >
                  Back
                </Button>
                <Button
                  variant="blue"
                  arrow={!loading}
                  onClick={goNext}
                  disabled={loading}
                >
                  {loading
                    ? "Scoring…"
                    : currentIndex === questions.length - 1
                    ? "Finish & get feedback"
                    : "Next question"}
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* RESULTS */}
        {stage === "results" && feedback && (
          <div className="max-w-2xl space-y-6">
            <Card padding="lg" className="text-center">
              <ScoreRing
                value={feedback.score ?? 0}
                label="Interview Score"
                sublabel={`for ${role}`}
                color="blue"
                size={128}
              />
            </Card>

            <Card>
              <div className="mb-4 flex items-center gap-2.5">
                <CheckCircle2 size={18} className="text-green" aria-hidden="true" />
                <h3 className="font-serif text-[26px] text-ink">Strengths</h3>
              </div>
              <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-ink-2">
                {feedback.strengths?.map((s, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <div className="mb-4 flex items-center gap-2.5">
                <Sparkles size={18} className="text-amber" aria-hidden="true" />
                <h3 className="font-serif text-[26px] text-ink">Areas to improve</h3>
              </div>
              <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-ink-2">
                {feedback.weaknesses?.map((w, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <div className="mb-4 flex items-center gap-2.5">
                <Bot size={18} className="text-brand" aria-hidden="true" />
                <h3 className="font-serif text-[26px] text-ink">Suggestions</h3>
              </div>
              <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-ink-2">
                {feedback.suggestions?.map((s, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Button
              variant="line"
              size="lg"
              icon={<RotateCcw size={16} />}
              onClick={restart}
              className="w-full"
            >
              Practice another role
            </Button>
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
}
