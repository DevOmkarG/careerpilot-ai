import { useEffect, useState } from "react";
import { Zap, Crown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = "https://careerpilot-ai-skk5.onrender.com";

export default function TokenBadge() {
  const navigate = useNavigate();
  const [tokens, setTokens] = useState(null);

  useEffect(() => {
    async function loadUsage() {
      try {
        const res = await axios.get(`${API}/me/usage`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setTokens(res.data);
      } catch {
        setTokens({ used: 0, limit: 3, plan: "free" });
      }
    }
    loadUsage();
  }, []);

  if (!tokens) return null;

  if (tokens.plan === "pro") {
    return (
      <div className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-amber/40 bg-amber/15 px-3.5 py-1 text-[12px] font-medium text-ink">
        <Crown size={13} className="text-amber" aria-hidden="true" />
        <span>Pro plan</span>
      </div>
    );
  }

  const remaining = Math.max(tokens.limit - tokens.used, 0);
  const isLow = remaining <= 1;

  return (
    <button
      type="button"
      onClick={() => navigate("/settings")}
      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
        isLow
          ? "border-amber/50 bg-amber/15 text-ink hover:bg-amber/25"
          : "border-brand/25 bg-brand/10 text-blue-ink hover:bg-brand/15"
      }`}
    >
      <Zap size={13} aria-hidden="true" />
      <span>
        {remaining} free {remaining === 1 ? "analysis" : "analyses"} left
      </span>
    </button>
  );
}
