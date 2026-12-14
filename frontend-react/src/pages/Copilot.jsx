import { useState } from "react";
import { Bot, Compass, FileText, IndianRupee, MapIcon, SendHorizonal, Sparkles, User } from "lucide-react";
import DashboardLayout from "../components/layout/DashboardLayout";
import AIChat from "../components/chat/AIChat";
import { api } from "../services/api";
import { Card, Eyebrow, PageTitle } from "../components/ui";

const topics = [
  { label: "Resume feedback", prompt: "Review my resume and highlight the top 3 improvements.", icon: FileText },
  { label: "Interview prep", prompt: "What interview questions should I prepare for based on my resume?", icon: Bot },
  { label: "Career guidance", prompt: "Which roles fit my current skills best?", icon: Compass },
  { label: "ATS optimization", prompt: "How can I raise my ATS score quickly?", icon: IndianRupee },
  { label: "Growth roadmap", prompt: "Suggest a 4-week skill roadmap based on my missing skills.", icon: MapIcon },
];

export default function Copilot() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Ask anything about your uploaded resume, ATS score, missing skills, or interview preparation.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(textOverride) {
    const query = (textOverride ?? input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { sender: "user", text: query }]);
    if (!textOverride) setInput("");
    setLoading(true);

    try {
      const res = await api.post("/chat", { message: query });
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: res.data?.answer || "No response received." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Unable to connect to CareerPilot AI right now." },
      ]);
    }
    setLoading(false);
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <PageTitle
          badge="Assistant"
          title={
            <>
              AI <em className="italic text-brand">copilot.</em>
            </>
          }
          subtitle="Your personal AI career assistant grounded in your uploaded resume."
        />

        <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
          <Card padding="md">
            <Eyebrow>Suggested prompts</Eyebrow>
            <h2 className="mt-1.5 font-serif text-[26px] leading-tight text-ink">
              Quick topics
            </h2>
            <p className="mt-1.5 text-[13.5px] text-ink-2">
              Click a topic to start a conversation immediately.
            </p>

            <div className="mt-5 space-y-2.5">
              {topics.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.label}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(t.prompt)}
                    className="flex min-h-[44px] w-full items-center gap-3 rounded-[12px] border border-line bg-paper px-4 py-2.5 text-left text-[13.5px] font-medium text-ink transition-colors hover:border-ink/40 hover:bg-paper-2 disabled:opacity-50 cursor-pointer"
                  >
                    <Icon size={16} className="shrink-0 text-brand" aria-hidden="true" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card padding="none" className="flex h-[520px] flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-line bg-paper/70 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink text-white">
                  <Bot size={18} />
                </div>
                <div>
                  <h2 className="font-serif text-[22px] leading-none text-ink">
                    CareerPilot Copilot
                  </h2>
                  <p className="mt-0.5 text-[12px] text-muted">
                    Answers based on your active resume session
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              {messages.map((msg, idx) =>
                msg.sender === "ai" ? (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-brand">
                      <Sparkles size={14} />
                    </div>
                    <div className="max-w-[85%] rounded-[14px] border border-line bg-paper px-4 py-3 text-[14px] leading-relaxed whitespace-pre-line text-ink-2">
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  <div key={idx} className="flex items-start justify-end gap-3">
                    <div className="max-w-[80%] rounded-[14px] bg-ink px-4 py-3 text-[14px] leading-relaxed text-white">
                      {msg.text}
                    </div>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper-2 text-ink">
                      <User size={14} />
                    </div>
                  </div>
                )
              )}

              {loading && (
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-brand">
                    <Sparkles size={14} />
                  </div>
                  <div className="animate-pulse rounded-[14px] border border-line bg-paper px-4 py-3 text-[14px] text-muted">
                    Thinking…
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-line bg-surface p-4">
              <div className="flex gap-2.5">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") sendMessage();
                  }}
                  placeholder="Ask CareerPilot AI…"
                  className="h-11 flex-1 rounded-[12px] border border-line bg-paper px-4 text-[14px] text-ink placeholder:text-muted/75 focus:border-brand focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => sendMessage()}
                  disabled={loading}
                  aria-label="Send message"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-blue-ink disabled:opacity-50 cursor-pointer"
                >
                  <SendHorizonal size={17} />
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <AIChat />
    </DashboardLayout>
  );
}
