import { forwardRef } from "react";

const baseInput =
  "w-full rounded-[12px] border border-line bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-muted/75 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 disabled:cursor-not-allowed disabled:opacity-60";

export function Field({ label, hint, error, htmlFor, children, className = "" }) {
  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="mb-1.5 block text-[13px] font-medium text-ink-2"
        >
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p className="mt-1.5 text-[12.5px] text-red-700">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-[12.5px] text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export const Input = forwardRef(function Input({ className = "", ...props }, ref) {
  return <input ref={ref} className={`${baseInput} min-h-[44px] ${className}`} {...props} />;
});

export const Textarea = forwardRef(function Textarea({ className = "", rows = 4, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={`${baseInput} resize-y leading-relaxed ${className}`}
      {...props}
    />
  );
});

export const Select = forwardRef(function Select({ className = "", children, ...props }, ref) {
  return (
    <select ref={ref} className={`${baseInput} min-h-[44px] ${className}`} {...props}>
      {children}
    </select>
  );
});
