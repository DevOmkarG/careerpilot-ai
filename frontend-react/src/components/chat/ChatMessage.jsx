import ReactMarkdown from "react-markdown";

export default function ChatMessage({ role, text }) {
  const isUser = role === "user";

  return (
    <div className={`mb-4 flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[90%] rounded-[14px] px-4 py-3 text-[14px] leading-relaxed ${
          isUser
            ? "bg-ink text-white"
            : "border border-line bg-paper text-ink-2"
        }`}
      >
        {isUser ? text : <ReactMarkdown>{text}</ReactMarkdown>}
      </div>
    </div>
  );
}
