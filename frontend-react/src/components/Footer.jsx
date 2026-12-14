import Logo from "./ui/Logo";

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Terms", href: "#terms" },
  { label: "Privacy", href: "#privacy" },
  { label: "Blog", href: "#blog" },
  { label: "Feedback", href: "#feedback" },
];

export default function Footer({ isHome = false }) {
  const resolveHref = (hash) => (isHome ? hash : `/${hash}`);

  return (
    <footer className="border-t border-line bg-paper py-9 text-[13.5px] text-muted">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <Logo subtitle={null} />
          <span className="text-muted">© 2026</span>
        </div>

        <nav
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-ink-2"
          aria-label="Footer"
        >
          {FOOTER_LINKS.map((item) => (
            <a
              key={item.href}
              href={resolveHref(item.href)}
              className="py-1 transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
