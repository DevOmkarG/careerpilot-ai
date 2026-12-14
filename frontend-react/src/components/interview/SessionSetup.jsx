import { Button, Card, Eyebrow, Field, Input } from "../ui";

const ROLE_PRESETS = [
  "Full-Stack Developer",
  "Backend Developer",
  "AI/ML Engineer",
  "Frontend Developer",
];

const INTERVIEW_TYPES = ["Mixed", "Behavioral", "Technical", "Role-fit"];
const EXPERIENCE_LEVELS = ["Internship", "Fresher", "1–3 years", "3+ years"];
const QUESTION_COUNTS = [3, 5, 8, 10];

function PillOption({ active, onClick, children, disabled }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex min-h-[36px] items-center rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer disabled:opacity-50 ${
        active
          ? "border-ink bg-ink text-white"
          : "border-line bg-surface text-ink-2 hover:border-ink/40 hover:bg-paper-2 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

export default function SessionSetup({
  role,
  onRoleChange,
  interviewType,
  onInterviewTypeChange,
  level,
  onLevelChange,
  questionCount,
  onQuestionCountChange,
  onStart,
  loading,
  disabled,
}) {
  return (
    <Card padding="md" className="lg:sticky lg:top-[92px]">
      <Eyebrow tone="muted">Session setup</Eyebrow>

      <div className="mt-5 space-y-5">
        <div>
          <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
            Target role
          </p>
          <div className="flex flex-wrap gap-2">
            {ROLE_PRESETS.map((preset) => (
              <PillOption
                key={preset}
                active={role === preset}
                disabled={disabled}
                onClick={() => onRoleChange(preset)}
              >
                {preset}
              </PillOption>
            ))}
          </div>
          <Field htmlFor="interview-role" className="mt-3">
            <Input
              id="interview-role"
              value={role}
              disabled={disabled}
              onChange={(e) => onRoleChange(e.target.value)}
              placeholder="Or type any custom role…"
              className="py-2.5 text-[14px]"
            />
          </Field>
        </div>

        <div>
          <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
            Interview type
          </p>
          <div className="flex flex-wrap gap-2">
            {INTERVIEW_TYPES.map((type) => (
              <PillOption
                key={type}
                active={interviewType === type}
                disabled={disabled}
                onClick={() => onInterviewTypeChange(type)}
              >
                {type}
              </PillOption>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
            Level
          </p>
          <div className="flex flex-wrap gap-2">
            {EXPERIENCE_LEVELS.map((lvl) => (
              <PillOption
                key={lvl}
                active={level === lvl}
                disabled={disabled}
                onClick={() => onLevelChange(lvl)}
              >
                {lvl}
              </PillOption>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">
            Questions
          </p>
          <div className="flex flex-wrap gap-2">
            {QUESTION_COUNTS.map((count) => (
              <PillOption
                key={count}
                active={questionCount === count}
                disabled={disabled}
                onClick={() => onQuestionCountChange(count)}
              >
                {count}
              </PillOption>
            ))}
          </div>
        </div>

        <Button
          variant="blue"
          size="lg"
          disabled={loading || disabled}
          onClick={onStart}
          className="mt-2 w-full"
        >
          {loading ? "Preparing session…" : "Start session"}
        </Button>
      </div>
    </Card>
  );
}
