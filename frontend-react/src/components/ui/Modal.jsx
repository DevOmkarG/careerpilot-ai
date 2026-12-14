import { useEffect } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  maxWidth = "max-w-md",
}) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") onClose?.();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/50 backdrop-blur-[2px]"
          />

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
            className={`relative z-10 w-full ${maxWidth} rounded-[18px] border border-line bg-surface p-6 shadow-[0_30px_60px_-24px_rgba(13,22,38,0.28)] md:p-8`}
          >
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-paper-2 hover:text-ink cursor-pointer"
              >
                <X size={18} />
              </button>
            )}

            {title && (
              <h2 className="pr-10 font-serif text-[30px] leading-tight tracking-[-0.02em] text-ink">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">{description}</p>
            )}

            <div className={title || description ? "mt-6" : ""}>{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
