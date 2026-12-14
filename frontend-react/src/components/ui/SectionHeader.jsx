import Eyebrow from "./Eyebrow";

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = false,
  className = "",
}) {
  if (align === "split") {
    return (
      <div
        className={`flex flex-col justify-between gap-6 md:flex-row md:items-end ${className}`}
      >
        <div>
          {eyebrow && (
            <Eyebrow tone={dark ? "dark" : "blue"} className="mb-4">
              {eyebrow}
            </Eyebrow>
          )}
          <h2
            className={`font-serif text-[36px] leading-[1.02] tracking-[-0.02em] md:text-[54px] lg:text-[62px] ${
              dark ? "text-white" : "text-ink"
            } [&>em]:italic ${dark ? "[&>em]:text-[#8fb0ff]" : "[&>em]:text-brand"}`}
          >
            {title}
          </h2>
        </div>
        {subtitle && (
          <p
            className={`max-w-[360px] text-[16px] leading-relaxed ${
              dark ? "text-[#b8c0d0]" : "text-ink-2"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : ""} ${className}`}
    >
      {eyebrow && (
        <Eyebrow tone={dark ? "dark" : "blue"} className="mb-4">
          {eyebrow}
        </Eyebrow>
      )}
      <h2
        className={`font-serif text-[36px] leading-[1.02] tracking-[-0.02em] md:text-[54px] lg:text-[62px] ${
          dark ? "text-white" : "text-ink"
        } [&>em]:italic ${dark ? "[&>em]:text-[#8fb0ff]" : "[&>em]:text-brand"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-[17px] leading-relaxed ${
            align === "center" ? "mx-auto max-w-xl" : "max-w-[440px]"
          } ${dark ? "text-[#b8c0d0]" : "text-ink-2"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
