import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function CountUpNumber({ value = 0, duration = 900, className = "" }) {
  const reduced = useReducedMotion();
  const target = Math.max(0, Number(value) || 0);
  const [display, setDisplay] = useState(reduced ? target : 0);

  useEffect(() => {
    if (reduced) return;

    let rafId = 0;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) rafId = requestAnimationFrame(step);
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration, reduced]);

  const shown = reduced ? target : display;

  return <span className={className}>{shown.toLocaleString()}</span>;
}
