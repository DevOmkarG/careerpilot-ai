import { useState } from "react";
import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import { Bell, Check, Crown, Moon, Save, Shield, Trash2 } from "lucide-react";
import { Button, Card, Eyebrow, Field, Input, PageTitle, Rupee } from "../components/ui";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSave, setAutoSave] = useState(true);

  return (
    <WorkspaceLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Preferences"
          title="Settings"
          subtitle="Manage your CareerPilot plan, workspace preferences, and account."
        />

        {/* Subscription */}
        <Card variant="highlight" padding="lg">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-ink text-white">
                <Crown size={19} aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-[28px] leading-tight text-ink">Free plan</h2>
                <p className="text-[14px] text-ink-2">3 resume analyses included</p>
              </div>
            </div>
            <Button variant="blue" arrow>
              Upgrade to Pro —{" "}
              <span className="font-serif text-[19px]">
                <Rupee />499
              </span>
              /mo
            </Button>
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
            <SettingRow
              icon={<Bell size={18} />}
              title="Notifications"
              value={notifications}
              onChange={setNotifications}
            />
            <SettingRow
              icon={<Moon size={18} />}
              title="Dark mode"
              value={darkMode}
              onChange={setDarkMode}
            />
            <SettingRow
              icon={<Shield size={18} />}
              title="Auto-save analysis"
              value={autoSave}
              onChange={setAutoSave}
            />
          </div>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card padding="lg">
            <Eyebrow>Profile</Eyebrow>
            <h2 className="mt-1.5 mb-6 font-serif text-[28px] leading-tight text-ink">Account</h2>
            <div className="space-y-4">
              <Field label="Name" htmlFor="settings-name">
                <Input id="settings-name" defaultValue={localStorage.getItem("name") || ""} />
              </Field>
              <Field label="Email" htmlFor="settings-email">
                <Input id="settings-email" defaultValue="user@email.com" />
              </Field>
              <Button variant="dark" icon={<Save size={16} />} className="w-full">
                Save Changes
              </Button>
            </div>
          </Card>

          <Card padding="lg" className="border-red-200">
            <Eyebrow tone="muted">Irreversible</Eyebrow>
            <h2 className="mt-1.5 mb-3 font-serif text-[28px] leading-tight text-red-700">
              Danger Zone
            </h2>
            <p className="text-[14.5px] leading-relaxed text-ink-2">
              Delete all your resume history permanently. This cannot be undone.
            </p>
            <Button variant="danger" icon={<Trash2 size={16} />} className="mt-7 w-full">
              Delete All History
            </Button>
          </Card>
        </div>
      </div>
    </WorkspaceLayout>
  );
}

function SettingRow({ icon, title, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div className="flex items-center gap-3.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-line bg-paper text-ink">
          {icon}
        </div>
        <span className="text-[15px] font-medium text-ink">{title}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        aria-label={title}
        onClick={() => onChange(!value)}
        className={`relative h-8 w-14 shrink-0 rounded-full border transition-colors cursor-pointer ${
          value ? "border-brand bg-brand" : "border-line bg-paper-2"
        }`}
      >
        <span
          className={`block h-6 w-6 rounded-full bg-surface shadow-xs transition-transform ${
            value ? "translate-x-7" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}
