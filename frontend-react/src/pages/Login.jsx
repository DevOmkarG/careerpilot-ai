import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { loginUser } from "../services/api";
import { Alert, Button, Card, Eyebrow, Field, Input, Logo } from "../components/ui";

export default function Login() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState(null); // { tone, text }

  const [form, setForm] = useState({
    email: "",
    password: "",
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
      const res = await loginUser(form);

      if (res.success === true) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("name", res.name);
        localStorage.setItem("role", res.role);
        showToast("Welcome back", "success");
        setTimeout(() => {
          navigate(res.role === "placement_officer" ? "/officer-dashboard" : "/upload");
        }, 500);
      } else {
        showToast(res.message || "Login failed", "error");
      }
    } catch (err) {
      console.log(err);
      showToast("Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-paper px-5 py-12 font-sans text-ink">
      <div className="mx-auto w-full max-w-[440px]">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/" aria-label="Back to CareerPilot home">
            <Logo />
          </Link>
          <Eyebrow className="mt-7">Sign in</Eyebrow>
          <h1 className="mt-2 font-serif text-[44px] leading-[1.04] tracking-[-0.02em] text-ink">
            Welcome <em className="italic text-brand">back.</em>
          </h1>
          <p className="mt-2 text-[15px] text-ink-2">Log in to your CareerPilot workspace</p>
        </div>

        <Card padding="lg">
          {toast && (
            <Alert tone={toast.tone} className="mb-5">
              {toast.text}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Email" htmlFor="login-email">
              <Input
                id="login-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </Field>

            <Field label="Password" htmlFor="login-password">
              <div className="relative">
                <Input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-paper-2 hover:text-ink cursor-pointer"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </Field>

            <Button
              type="submit"
              variant="blue"
              arrow={!loading}
              disabled={loading}
              className="mt-2 w-full"
            >
              {loading ? "Signing in…" : "Log in"}
            </Button>
          </form>

          <p className="mt-6 border-t border-line pt-5 text-center text-[14px] text-ink-2">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="font-medium text-blue-ink hover:underline">
              Sign up free
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
