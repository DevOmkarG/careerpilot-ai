export default function SectionTitle({ title, subtitle, className = "" }) {
  return (
    <div className={`mb-6 ${className}`}>
      <h2 className="font-serif text-[30px] leading-[1.08] tracking-[-0.015em] text-ink md:text-[36px]">
        {title}
      </h2>
      {subtitle && <p className="mt-1.5 text-[14.5px] text-ink-2">{subtitle}</p>}
    </div>
  );
}
