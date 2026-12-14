import { useState } from "react";
import { Button, Input } from "../ui";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  function submit() {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  }

  return (
    <div className="flex gap-2.5">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask CareerPilot AI…"
      />
      <Button variant="blue" onClick={submit}>
        Send
      </Button>
    </div>
  );
}
