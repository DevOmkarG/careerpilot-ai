import { useEffect, useState } from "react";
import { Check, Crown, Save, Shield, Trash2 } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { api } from "../services/api";
import {
  Alert,
  Button,
  Card,
  Eyebrow,
  Field,
  Input,
  PageTitle,
  Rupee,
} from "../components/ui";

export default function SettingsPage() {
  const [usage, setUsage] = useState({ used: 0, limit: 3, plan: "free" });
  const [upgrading, setUpgrading] = useState(false);
  const [displayName, setDisplayName] = useState(
    () => localStorage.getItem("name") || ""
  );
  const [autoSave, setAutoSave] = useState(true);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let active = true;
    async function loadUsage() {
      try {
        const res = await api.get("/me/usage");
        if (active && res.data) setUsage(res.data);
      } catch {
        // Keep defaults if request fails
      }
    }
    loadUsage();
    return () => {
      active = false;
    };
  }, []);

  async function handleUpgrade() {
    setUpgrading(true);
    setStatus(null);
    try {
      const res = await api.post("/me/upgrade");
      if (res.data?.plan) {
        setUsage((prev) => ({ ...prev, plan: res.data.plan }));
        setStatus({ tone: "success", text: "Upgraded to Pro plan." });
      }
    } catch {
      setStatus({ tone: "error", text: "Could not complete upgrade right now." });
    }
    setUpgrading(false);
  }

  function handleSaveLocalName(e) {
    e.preventDefault();
    const trimmed = displayName.trim();
    if (!trimmed) return;
    localStorage.setItem("name", trimmed);
    setStatus({ tone: "success", text: "Display name updated for this browser session." });
  }

  function handleClearLocalCache() {
    if (!window.confirm("Clear the cached resume analysis stored in this browser?")) return;
    localStorage.removeItem("resumeAnalysis");
    setStatus({ tone: "info", text: "Cached local analysis cleared." });
  }

  const isPro = usage.plan === "pro";

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Preferences"
          title="Settings"
          subtitle="Manage your CareerPilot plan, display name, and workspace session."
        />

        {status && (
          <Alert tone={status.tone} onDismiss={() => setStatus(null)}>
            {status.text}
          </Alert>
        )}

        {/* Subscription */}
        <Card variant={isPro ? "default" : "highlight"} padding="lg">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-ink text-white">
                <Crown size={19} aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-[28px] leading-tight text-ink">
                  {isPro ? "Pro plan active" : "Free plan"}
                </h2>
                <p className="text-[14px] text-ink-2">
                  {isPro
                    ? "Unlimited resume analyses and full toolkit access."
                    : `${usage.used} of ${usage.limit} free resume analyses used.`}
                </p>
              </div>
            </div>

            {!isPro && (
              <Button variant="blue" arrow disabled={upgrading} onClick={handleUpgrade}>
                {upgrading ? (
                  "Upgrading…"
                ) : (
                  <>
                    Upgrade to Pro —{" "}
                    <span className="font-serif text-[19px]">
                      <Rupee />499
                    </span>
                    /mo
                  </>
                )}
              </Button>
            )}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5">
            {["Unlimited analyses", "AI cover letters", "Interview simulator"].map((f) => (
              <span
                key={f}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-2"
              >
                <Check size={14} className="text-green" aria-hidden="true" />
                {f}
              </span>
            ))}
          </div>
        </Card>

        {/* General */}
        <Card padding="lg">
          <Eyebrow>Workspace</Eyebrow>
          <h2 className="mt-1.5 mb-6 font-serif text-[30px] leading-tight text-ink">General</h2>

          <div className="divide-y divide-line">
            <div className="flex items-center justify-between gap-4 py-2">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-line bg-paper text-ink">
                  <Shield size={18} />
                </div>
                <div>
                  <p className="text-[15px] font-medium text-ink">Cache latest analysis</p>
                  <p className="text-[13px] text-muted">
                    Keep your most recent resume report ready on the dashboard.
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoSave}
                aria-label="Cache latest analysis"
                onClick={() => setAutoSave((v) => !v)}
                className={`relative h-8 w-14 shrink-0 rounded-full border transition-colors cursor-pointer ${
                  autoSave ? "border-brand bg-brand" : "border-line bg-paper-2"
                }`}
              >
                <span
                  className={`block h-6 w-6 rounded-full bg-surface shadow-xs transition-transform ${
                    autoSave ? "translate-x-7" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card padding="lg">
            <Eyebrow>Profile</Eyebrow>
            <h2 className="mt-1.5 mb-6 font-serif text-[28px] leading-tight text-ink">
              Session display
            </h2>
            <form onSubmit={handleSaveLocalName} className="space-y-4">
              <Field label="Display name" htmlFor="settings-name">
                <Input
                  id="settings-name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Your name"
                />
              </Field>
              <Button type="submit" variant="dark" icon={<Save size={16} />} className="w-full">
                Update display name
              </Button>
            </form>
          </Card>

          <Card padding="lg" className="border-red-200">
            <Eyebrow tone="muted">Local session</Eyebrow>
            <h2 className="mt-1.5 mb-3 font-serif text-[28px] leading-tight text-red-700">
              Clear cached report
            </h2>
            <p className="text-[14.5px] leading-relaxed text-ink-2">
              Remove the locally cached resume report from this browser. Saved reports in History
              are unaffected.
            </p>
            <Button
              variant="danger"
              icon={<Trash2 size={16} />}
              onClick={handleClearLocalCache}
              className="mt-7 w-full"
            >
              Clear cached analysis
            </Button>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
