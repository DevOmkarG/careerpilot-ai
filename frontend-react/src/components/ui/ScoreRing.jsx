import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const COLORS = {
  blue: "var(--blue)",
  green: "var(--green)",
  amber: "var(--amber)",
  ink: "var(--ink)",
};

export default function ScoreRing({
  value = 0,
  max = 100,
  size = 112,
  strokeWidth = 8,
  color = "blue",
  suffix = "",
  label,
  sublabel,
  delayMs = 200,
  className = "",
}) {
  const reduced = useReducedMotion();
  const clamped = Math.max(0, Math.min(Number(value) || 0, max));
  const [display, setDisplay] = useState(reduced ? clamped : 0);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - clamped / max);
  const [offset, setOffset] = useState(reduced ? targetOffset : circumference);

  useEffect(() => {
    if (reduced) return;

    let rafId = 0;
    const duration = 1200;
    const start = performance.now() + delayMs;

    const timer = setTimeout(() => {
      setOffset(targetOffset);
    }, Math.max(20, delayMs));

    function step(now) {
      const p = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(clamped * eased));
      if (p < 1) rafId = requestAnimationFrame(step);
    }

    rafId = requestAnimationFrame(step);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [clamped, targetOffset, delayMs, reduced]);

  const stroke = COLORS[color] || color;
  const shownDisplay = reduced ? clamped : display;
  const shownOffset = reduced ? targetOffset : offset;

  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <div
        className="relative grid place-items-center"
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#ece9df"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={shownOffset}
            style={{
              transition: reduced
                ? "none"
                : "stroke-dashoffset 1.3s cubic-bezier(0.3, 0.7, 0.2, 1)",
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-serif leading-none tracking-[-0.02em] text-ink tabular-nums"
            style={{ fontSize: Math.round(size * 0.36) }}
          >
            {shownDisplay}
            {suffix && <span className="text-[0.55em] text-muted">{suffix}</span>}
          </span>
        </div>
      </div>
      {label && (
        <span className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
          {label}
        </span>
      )}
      {sublabel && <span className="mt-0.5 text-[12px] text-ink-2">{sublabel}</span>}
    </div>
  );
}
