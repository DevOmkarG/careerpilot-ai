import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import TokenBadge from "../subscription/TokenBadge";

const ROUTE_LABELS = {
  "/dashboard": "Workspace · Overview",
  "/resume": "Workspace · Resume Optimizer",
  "/upload": "Workspace · Resume Upload",
  "/cover-letter": "Workspace · Cover Letter",
  "/job-matcher": "Workspace · Job Matcher",
  "/interview": "Workspace · Interview AI",
  "/applications": "Workspace · Applications",
  "/history": "Workspace · History",
  "/career-tools": "Workspace · Career Tools",
  "/copilot": "Workspace · AI Copilot",
  "/profile": "Account · Profile",
  "/settings": "Account · Settings",
};

export default function DashboardHeader({ onOpenMobile, breadcrumb }) {
  const location = useLocation();
  const name = typeof window !== "undefined" ? localStorage.getItem("name") : null;
  const displayName = name?.trim() || "Member";
  const initial = displayName[0].toUpperCase();
  const label = breadcrumb || ROUTE_LABELS[location.pathname] || "CareerPilot Workspace";

  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-4 border-b border-line bg-paper/90 px-4 backdrop-blur-md sm:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-paper-2 md:hidden cursor-pointer"
        >
          <Menu size={18} />
        </button>

        <span className="hidden truncate font-mono text-[11px] uppercase tracking-[0.08em] text-muted sm:inline-block">
          {label}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
        <TokenBadge />

        <Link
          to="/profile"
          className="flex min-h-[38px] items-center gap-2.5 rounded-full border border-line bg-surface py-1 pl-1.5 pr-3.5 transition-colors hover:bg-paper-2"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[12px] font-semibold text-white">
            {initial}
          </span>
          <span className="max-w-[110px] truncate text-[13.5px] font-medium text-ink">
            {displayName}
          </span>
        </Link>
      </div>
    </header>
  );
}
