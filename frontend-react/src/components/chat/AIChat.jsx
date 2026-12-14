import { useState } from "react";
import axios from "axios";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bot, SendHorizonal, Sparkles, User, X } from "lucide-react";

export default function AIChat() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: `Welcome to CareerPilot AI

I'm your personal Resume Assistant.

• Resume Review
• ATS Score Improvement
• Missing Skills Analysis
• Interview Preparation
• Career Guidance

How can I help you today?`,
    },
  ]);

  async function sendMessage() {
    if (!message.trim()) return;

    const userMessage = { sender: "user", text: message };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await axios.post("https://careerpilot-ai-skk5.onrender.com/chat", {
        message,
      });
      setMessages((prev) => [...prev, { sender: "ai", text: res.data.answer }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Unable to connect to AI." },
      ]);
    }

    setLoading(false);
    setMessage("");
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open AI assistant"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-[0_14px_30px_-10px_rgba(31,86,240,0.55)] transition-transform hover:-translate-y-0.5 cursor-pointer"
      >
        <Bot size={24} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-24 right-4 z-50 flex h-[540px] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-[18px] border border-line bg-surface shadow-[0_30px_60px_-20px_rgba(13,22,38,0.28)] sm:right-6"
          >
            <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-ink text-white">
                  <Bot size={20} />
                </div>
                <div>
                  <h2 className="font-serif text-[22px] leading-none text-ink">CareerPilot AI</h2>
                  <p className="mt-0.5 text-[12px] text-muted">Resume Assistant</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                className="flex h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-paper-2 hover:text-ink cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.map((msg, index) => (
                <div key={index}>
                  {msg.sender === "ai" ? (
                    <div className="flex items-start gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-brand">
                        <Sparkles size={14} />
                      </div>
                      <div className="max-w-[84%] rounded-[14px] border border-line bg-paper px-4 py-3 text-[13.5px] leading-relaxed whitespace-pre-line text-ink-2">
                        {msg.text}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-end gap-2.5">
                      <div className="max-w-[80%] rounded-[14px] bg-ink px-4 py-3 text-[13.5px] leading-relaxed text-white">
                        {msg.text}
                      </div>
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper-2 text-ink">
                        <User size={14} />
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-start gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-brand">
                    <Sparkles size={14} />
                  </div>
                  <div className="animate-pulse rounded-[14px] border border-line bg-paper px-4 py-3 text-[13.5px] text-muted">
                    Thinking…
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-line bg-paper/60 px-4 py-2.5">
              {[
                { label: "Resume Review", prompt: "Review my resume" },
                { label: "ATS Score", prompt: "Improve my ATS score" },
                { label: "Interview", prompt: "Generate interview questions" },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => setMessage(chip.prompt)}
                  className="rounded-full border border-line bg-surface px-3 py-1 text-[11.5px] font-medium text-ink-2 transition-colors hover:border-ink/40 hover:text-ink cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="border-t border-line bg-surface p-3.5">
              <div className="flex gap-2">
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") sendMessage();
                  }}
                  placeholder="Ask CareerPilot AI…"
                  className="h-11 flex-1 rounded-[12px] border border-line bg-paper px-3.5 text-[14px] text-ink placeholder:text-muted/75 focus:border-brand focus:outline-none"
                />
                <button
                  type="button"
                  onClick={sendMessage}
                  aria-label="Send message"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-blue-ink cursor-pointer"
                >
                  <SendHorizonal size={17} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
