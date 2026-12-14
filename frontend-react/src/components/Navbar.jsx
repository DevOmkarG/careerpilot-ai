import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Button from "./ui/Button";
import Logo from "./ui/Logo";

const NAV_LINKS = [
  { label: "How it works", href: "#how" },
  { label: "Mock interview", href: "#interview" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar({ isHome = false }) {
  const [stuck, setStuck] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setStuck(y > 20);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const resolveHref = (hash) => (isHome ? hash : `/${hash}`);

  return (
    <>
      {isHome && (
        <div
          aria-hidden="true"
          className="fixed left-0 top-0 z-[60] h-[2px] bg-brand transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      )}

      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
          stuck || mobileOpen
            ? "border-line bg-paper/90 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1180px] items-center justify-between px-5 sm:px-8">
          <Link to="/" className="shrink-0" aria-label="CareerPilot home">
            <Logo />
          </Link>

          <nav
            className="hidden items-center gap-7 text-[14.5px] text-ink-2 md:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                className="relative py-1 transition-colors hover:text-ink after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-ink after:transition-[width] after:duration-250 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              to="/login"
              className="inline-flex min-h-[44px] items-center px-4 text-[14.5px] font-medium text-ink-2 transition-colors hover:text-ink"
            >
              Log in
            </Link>
            <Button to="/signup" variant="dark" size="sm">
              Sign up free
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-line bg-paper px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={resolveHref(item.href)}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-[12px] px-3 text-[15px] font-medium text-ink-2 hover:bg-paper-2 hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-line pt-4">
              <Button to="/login" variant="line" size="sm" onClick={() => setMobileOpen(false)}>
                Log in
              </Button>
              <Button to="/signup" variant="dark" size="sm" onClick={() => setMobileOpen(false)}>
                Sign up free
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
