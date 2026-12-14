import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Building2, Copy, Check } from "lucide-react";
import { Alert, Button, Card, Eyebrow, Field, Input, Logo } from "../components/ui";

const API = "https://careerpilot-ai-skk5.onrender.com";

export default function OfficerSignup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    college_name: "",
    college_code: "",
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [createdCode, setCreatedCode] = useState(null);
  const [copied, setCopied] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function showToast(text, tone = "error") {
    setToast({ text, tone });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${API}/officer/signup`, form);
      if (!res.data.success) {
        showToast(res.data.message || "Signup failed");
      } else {
        setCreatedCode(res.data.college_code);
      }
    } catch (err) {
      console.error(err);
      showToast("Something went wrong");
    }
    setLoading(false);
  }

  function copyCode() {
    navigator.clipboard.writeText(createdCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (createdCode) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper px-5 py-12 font-sans text-ink">
        <Card padding="lg" className="w-full max-w-[440px] text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[14px] border border-green/30 bg-green/10 text-green">
            <Check size={22} />
          </div>
          <Eyebrow className="mt-6">Campus ready</Eyebrow>
          <h1 className="mt-2 font-serif text-[38px] leading-[1.06] tracking-[-0.02em] text-ink">
            College registered!
          </h1>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-2">
            Share this code with your students — they&apos;ll enter it during signup so their
            resume analyses show up on your dashboard.
          </p>

          <div className="mt-6 flex items-center justify-between rounded-[12px] border border-line bg-paper px-4 py-3.5">
            <span className="font-mono text-[18px] font-medium text-ink">{createdCode}</span>
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-[13px] font-medium text-blue-ink hover:bg-paper-2 cursor-pointer"
            >
              <Copy size={14} />
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          <Button variant="blue" arrow onClick={() => navigate("/login")} className="mt-7 w-full">
            Go to login
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col justify-center bg-paper px-5 py-12 font-sans text-ink">
      <div className="mx-auto w-full max-w-[460px]">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" aria-label="Back to CareerPilot home">
            <Logo />
          </Link>
          <div className="mt-6 flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-surface text-ink">
            <Building2 size={19} aria-hidden="true" />
          </div>
          <Eyebrow className="mt-4">Campus</Eyebrow>
          <h1 className="mt-2 font-serif text-[42px] leading-[1.04] tracking-[-0.02em] text-ink">
            Register your <em className="italic text-brand">college.</em>
          </h1>
          <p className="mt-2 text-[15px] text-ink-2">
            For placement officers &amp; training coordinators
          </p>
        </div>

        <Card padding="lg">
          {toast && (
            <Alert tone={toast.tone} className="mb-5">
              {toast.text}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Your name" htmlFor="officer-name">
              <Input
                id="officer-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Field>

            <Field label="Work email" htmlFor="officer-email">
              <Input
                id="officer-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </Field>

            <Field label="Password" htmlFor="officer-password">
              <Input
                id="officer-password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </Field>

            <Field label="College name" htmlFor="officer-college">
              <Input
                id="officer-college"
                name="college_name"
                placeholder="e.g. ICEEM College"
                value={form.college_name}
                onChange={handleChange}
                required
              />
            </Field>

            <Field
              label="Choose a college code"
              htmlFor="officer-code"
              hint="Students will enter this code during signup to join your college."
            >
              <Input
                id="officer-code"
                name="college_code"
                placeholder="e.g. ICEEM2026"
                value={form.college_code}
                onChange={handleChange}
                required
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
              {loading ? "Creating…" : "Register college"}
            </Button>
          </form>

          <p className="mt-6 border-t border-line pt-5 text-center text-[14px] text-ink-2">
            Already registered?{" "}
            <Link to="/login" className="font-medium text-blue-ink hover:underline">
              Log in
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
