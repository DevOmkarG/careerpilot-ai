import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { signupUser } from "../services/api";
import { Alert, Button, Card, Eyebrow, Field, Input, Logo } from "../components/ui";

const perks = [
  "3 free resume analyses",
  "Instant ATS score",
  "No credit card required",
];

export default function Signup() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    college_code: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const showToast = (text, tone = "info") => {
    setToast({ text, tone });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await signupUser(form);
      console.log("SIGNUP RESPONSE:", res);

      if (!res.success) {
        showToast(res.message || "Signup failed", "error");
        return;
      }

      showToast("Account created", "success");
      setTimeout(() => navigate("/login"), 800);
    } catch (err) {
      console.log(err);
      showToast("Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-paper px-5 py-12 font-sans text-ink">
      <div className="mx-auto w-full max-w-[460px]">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" aria-label="Back to CareerPilot home">
            <Logo />
          </Link>
          <Eyebrow className="mt-7">Get started</Eyebrow>
          <h1 className="mt-2 font-serif text-[44px] leading-[1.04] tracking-[-0.02em] text-ink">
            Create your <em className="italic text-brand">account.</em>
          </h1>
          <p className="mt-2 text-[15px] text-ink-2">Join CareerPilot — free to start</p>
        </div>

        <Card padding="lg">
          <div className="mb-6 flex flex-wrap gap-x-4 gap-y-2 border-b border-line pb-5">
            {perks.map((p) => (
              <span
                key={p}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-2"
              >
                <Check size={13} className="text-green" aria-hidden="true" />
                {p}
              </span>
            ))}
          </div>

          {toast && (
            <Alert tone={toast.tone} className="mb-5">
              {toast.text}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Full name" htmlFor="signup-name">
              <Input
                id="signup-name"
                type="text"
                name="name"
                placeholder="Riya Kulkarni"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Field>

            <Field label="Email" htmlFor="signup-email">
              <Input
                id="signup-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </Field>

            <Field label="Password" htmlFor="signup-password">
              <Input
                id="signup-password"
                type="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
              />
            </Field>

            <Field
              label="College code (optional)"
              htmlFor="signup-college"
              hint="Enter your placement cell code if your campus uses CareerPilot."
            >
              <Input
                id="signup-college"
                type="text"
                name="college_code"
                placeholder="e.g. ICEEM2026"
                value={form.college_code}
                onChange={handleChange}
                className="font-mono"
              />
            </Field>

            <Button
              type="submit"
              variant="blue"
              arrow={!loading}
              disabled={loading}
              className="mt-2 w-full"
            >
              {loading ? "Creating account…" : "Create free account"}
            </Button>
          </form>

          <div className="mt-6 space-y-2 border-t border-line pt-5 text-center text-[14px] text-ink-2">
            <p>
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-blue-ink hover:underline">
                Log in
              </Link>
            </p>
            <p className="text-[13px] text-muted">
              Placement officer?{" "}
              <Link to="/officer-signup" className="font-medium text-blue-ink hover:underline">
                Register your college
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
