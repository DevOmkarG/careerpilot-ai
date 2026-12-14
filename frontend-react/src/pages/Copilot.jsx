import { Bot, Compass, FileText, IndianRupee, MapIcon } from "lucide-react";
import WorkspaceLayout from "../components/layout/WorkspaceLayout";
import AIChat from "../components/chat/AIChat";
import { Card, Eyebrow, PageTitle } from "../components/ui";

const topics = [
  { label: "Resume feedback", icon: FileText },
  { label: "Interview prep", icon: Bot },
  { label: "Career guidance", icon: Compass },
  { label: "Salary benchmarking", icon: IndianRupee },
  { label: "Growth roadmap", icon: MapIcon },
];

export default function Copilot() {
  return (
    <WorkspaceLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Assistant"
          title={
            <>
              AI <em className="italic text-brand">Copilot.</em>
            </>
          }
          subtitle="Your personal AI career assistant."
        />

        <Card padding="lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-paper text-brand">
            <Bot size={20} aria-hidden="true" />
          </div>
          <Eyebrow className="mt-5">Topics</Eyebrow>
          <h2 className="mt-1.5 font-serif text-[30px] leading-tight text-ink">
            Ask anything about your search
          </h2>
          <p className="mt-2 text-[14.5px] text-ink-2">
            Open the assistant in the bottom-right corner and ask about any of these topics.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {topics.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.label}
                  className="flex items-center gap-3 rounded-[12px] border border-line bg-paper px-4 py-3.5 text-[14px] font-medium text-ink"
                >
                  <Icon size={16} className="shrink-0 text-brand" aria-hidden="true" />
                  <span>{t.label}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <AIChat />
    </WorkspaceLayout>
  );
}
