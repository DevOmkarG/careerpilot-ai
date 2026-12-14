export default function Rupee({ className = "" }) {
  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="sr-only">₹</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 18 26"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="inline-block h-[0.72em] w-[0.52em] translate-y-[0.02em]"
      >
        <path d="M3 4h12" />
        <path d="M3 9.5h12" />
        <path d="M6 4c3.5 0 6 2.1 6 5.5S9.5 15 6 15H3l9.5 9" />
      </svg>
    </span>
  );
}
