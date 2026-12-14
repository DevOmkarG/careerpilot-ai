import { useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function usePointerTilt(maxDeg = 2.5) {
  const reduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  if (reduced) {
    return {
      style: undefined,
      handlers: {},
    };
  }

  const handlers = {
    onMouseMove: (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        rx: Number((-py * maxDeg * 2).toFixed(2)),
        ry: Number((px * maxDeg * 2).toFixed(2)),
      });
    },
    onMouseLeave: () => setTilt({ rx: 0, ry: 0 }),
  };

  return {
    style: {
      transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      transition: "transform 220ms cubic-bezier(0.2, 0.7, 0.2, 1)",
    },
    handlers,
  };
}
