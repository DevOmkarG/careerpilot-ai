import { ArrowLeft, Bot, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { Button, Card, ProgressBar, ScoreRing, Skeleton, Textarea } from "../ui";
import FeedbackBar from "./FeedbackBar";

export default function InterviewWorkspace({
  stage,
  role,
  questionCount,
  questions,
  currentIndex,
  currentAnswer,
  onAnswerChange,
  onBack,
  onNext,
  onRestart,
  feedback,
  loading,
}) {
  const total = questions.length || questionCount;
  const headerLeft =
    stage === "live"
      ? `Question ${currentIndex + 1} of ${total}`
      : stage === "results"
      ? `Completed · ${total} questions`
      : `Ready · ${total} questions`;

  const hasFeedbackBars =
    feedback &&
    (typeof feedback.clarity === "number" ||
      typeof feedback.structure === "number" ||
      typeof feedback.relevance === "number");

  return (
    <Card padding="lg" className="flex min-h-[470px] flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-line pb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
          <span>{headerLeft}</span>
          <span className="inline-flex items-center gap-2">
            <span
              className={`h-[7px] w-[7px] rounded-full ${
                stage === "live"
                  ? "bg-red-600 animate-pulse"
                  : stage === "results"
                  ? "bg-green"
                  : "bg-brand"
              }`}
              aria-hidden="true"
            />
            {stage === "live"
              ? "Practising"
              : stage === "results"
              ? "Scored"
              : "Standby"}
          </span>
        </div>

        {/* SETUP / STANDBY */}
        {stage === "setup" && !loading && (
          <div className="py-12 sm:py-16">
            <div className="flex h-12 w-12 items-center justify-center rounded-[14px] border border-line bg-paper text-brand">
              <Bot size={22} aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-serif text-[32px] leading-[1.1] tracking-[-0.015em] text-ink">
              {role.trim()
                ? `Ready to practise for ${role}.`
                : "Choose a target role to begin."}
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-2">
              CareerPilot generates tailored questions using your target role and the skills from
              your most recently analyzed resume, then scores your answers with actionable
              feedback.
            </p>
            <div className="mt-7 rounded-[14px] border border-line bg-paper p-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
                How scoring works
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
                Answer each question as you would out loud. At the end of the session, you&apos;ll
                receive an overall interview score alongside specific strengths, gaps, and next
                steps.
              </p>
            </div>
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="space-y-5 py-8">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-40 w-full" />
            <div className="flex justify-between pt-2">
              <Skeleton className="h-11 w-28 rounded-full" />
              <Skeleton className="h-11 w-40 rounded-full" />
            </div>
          </div>
        )}

        {/* LIVE QUESTION & ANSWER */}
        {stage === "live" && !loading && questions.length > 0 && (
          <div className="mt-5 space-y-5">
            <ProgressBar
              value={currentIndex + 1}
              max={questions.length}
              label="Session progress"
              valueText={`${Math.round(((currentIndex + 1) / questions.length) * 100)}%`}
            />

            <h2 className="pt-1 font-serif text-[28px] leading-[1.15] tracking-[-0.015em] text-ink sm:text-[32px]">
              {questions[currentIndex]}
            </h2>

            <div>
              <Textarea
                rows={7}
                value={currentAnswer}
                onChange={(e) => onAnswerChange(e.target.value)}
                placeholder="Type your answer as you'd say it out loud…"
                className="bg-paper"
              />
            </div>
          </div>
        )}

        {/* RESULTS */}
        {stage === "results" && !loading && feedback && (
          <div className="mt-6 space-y-6">
            <div
              className={`grid gap-6 rounded-[16px] border border-line bg-paper p-6 ${
                hasFeedbackBars ? "sm:grid-cols-[1fr_auto] sm:items-center" : ""
              }`}
            >
              {hasFeedbackBars ? (
                <div className="space-y-3.5">
                  {typeof feedback.clarity === "number" && (
                    <FeedbackBar label="Clarity" value={feedback.clarity} />
                  )}
                  {typeof feedback.structure === "number" && (
                    <FeedbackBar label="Structure" value={feedback.structure} />
                  )}
                  {typeof feedback.relevance === "number" && (
                    <FeedbackBar label="Relevance" value={feedback.relevance} />
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:gap-6">
                  <ScoreRing
                    value={feedback.score ?? 0}
                    label="Answer score"
                    color="blue"
                    size={112}
                  />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                      Session evaluation
                    </p>
                    <h2 className="mt-1 font-serif text-[28px] leading-tight text-ink">
                      Feedback for {role}
                    </h2>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">
                      Scored on clarity, relevance, and confidence across {questions.length}{" "}
                      responses.
                    </p>
                  </div>
                </div>
              )}

              {hasFeedbackBars && (
                <div className="flex justify-center">
                  <ScoreRing
                    value={feedback.score ?? 0}
                    label="Answer score"
                    color="blue"
                    size={110}
                  />
                </div>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[14px] border border-line bg-paper/70 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green" aria-hidden="true" />
                  <h3 className="font-serif text-[22px] leading-none text-ink">Strengths</h3>
                </div>
                <ul className="space-y-2 text-[14px] leading-relaxed text-ink-2">
                  {feedback.strengths?.length ? (
                    feedback.strengths.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                        <span>{s}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-muted">No strengths listed.</li>
                  )}
                </ul>
              </div>

              <div className="rounded-[14px] border border-line bg-paper/70 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles size={17} className="text-amber" aria-hidden="true" />
                  <h3 className="font-serif text-[22px] leading-none text-ink">
                    Areas to improve
                  </h3>
                </div>
                <ul className="space-y-2 text-[14px] leading-relaxed text-ink-2">
                  {feedback.weaknesses?.length ? (
                    feedback.weaknesses.map((w, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                        <span>{w}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-muted">No weaknesses noted.</li>
                  )}
                </ul>
              </div>
            </div>

            {feedback.suggestions?.length > 0 && (
              <div className="rounded-[14px] border border-line bg-paper/70 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Bot size={17} className="text-brand" aria-hidden="true" />
                  <h3 className="font-serif text-[22px] leading-none text-ink">
                    Next suggestions
                  </h3>
                </div>
                <ul className="space-y-2 text-[14px] leading-relaxed text-ink-2">
                  {feedback.suggestions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* FOOTER ACTIONS */}
      {stage === "live" && !loading && questions.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <Button
            variant="line"
            icon={<ArrowLeft size={15} />}
            onClick={onBack}
            disabled={currentIndex === 0}
          >
            Back
          </Button>
          <Button variant="blue" arrow onClick={onNext}>
            {currentIndex === questions.length - 1
              ? "Finish & get feedback"
              : "Next question"}
          </Button>
        </div>
      )}

      {stage === "results" && !loading && (
        <div className="mt-6 border-t border-line pt-5">
          <Button variant="line" icon={<RotateCcw size={15} />} onClick={onRestart}>
            Practice another role
          </Button>
        </div>
      )}
    </Card>
  );
}
