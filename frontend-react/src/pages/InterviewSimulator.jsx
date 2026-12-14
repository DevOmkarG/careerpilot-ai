import { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { generateInterview, submitInterview as submitInterviewApi } from "../services/api";
import { Alert, PageTitle } from "../components/ui";
import SessionSetup from "../components/interview/SessionSetup";
import InterviewWorkspace from "../components/interview/InterviewWorkspace";

export default function InterviewPage() {
  const [stage, setStage] = useState("setup");
  const [role, setRole] = useState("Full-Stack Developer");
  const [interviewType, setInterviewType] = useState("Mixed");
  const [level, setLevel] = useState("Fresher");
  const [questionCount, setQuestionCount] = useState(5);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);

  async function startInterview() {
    if (!role.trim()) {
      setError("Enter or select the role you're interviewing for.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await generateInterview({
        role: role.trim(),
        interview_type: interviewType,
        level,
        num_questions: questionCount,
      });
      const fetched = Array.isArray(res.data?.questions) ? res.data.questions : [];
      const selected = fetched.slice(0, questionCount);
      if (selected.length === 0) {
        setError("No questions were returned. Please try again.");
        setLoading(false);
        return;
      }
      setQuestions(selected);
      setAnswers(new Array(selected.length).fill(""));
      setCurrentIndex(0);
      setCurrentAnswer("");
      setFeedback(null);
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
      handleFinish(updated);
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

  async function handleFinish(finalAnswers) {
    setError("");
    setLoading(true);
    try {
      const res = await submitInterviewApi({
        role: role.trim(),
        questions,
        answers: finalAnswers,
      });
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
    setQuestions([]);
    setAnswers([]);
    setCurrentIndex(0);
    setCurrentAnswer("");
    setFeedback(null);
    setError("");
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Interview AI"
          title={
            <>
              Practise the <em className="italic text-brand">real thing.</em>
            </>
          }
          subtitle="Answer role-specific questions and get feedback on every response."
        />

        {error && (
          <Alert tone="error" onDismiss={() => setError("")} className="max-w-3xl">
            {error}
          </Alert>
        )}

        <div className="grid gap-6 lg:grid-cols-[360px_1fr] lg:items-start">
          <SessionSetup
            role={role}
            onRoleChange={setRole}
            interviewType={interviewType}
            onInterviewTypeChange={setInterviewType}
            level={level}
            onLevelChange={setLevel}
            questionCount={questionCount}
            onQuestionCountChange={setQuestionCount}
            onStart={startInterview}
            loading={loading}
            disabled={stage === "live"}
          />

          <InterviewWorkspace
            stage={stage}
            role={role}
            questionCount={questionCount}
            questions={questions}
            currentIndex={currentIndex}
            currentAnswer={currentAnswer}
            onAnswerChange={setCurrentAnswer}
            onBack={goBack}
            onNext={goNext}
            onRestart={restart}
            feedback={feedback}
            loading={loading}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
