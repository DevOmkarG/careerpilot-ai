import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileSignature,
  FileText,
  History,
  LayoutDashboard,
  LogOut,
  Settings,
  User,
  Wrench,
  X,
} from "lucide-react";
import Logo from "../ui/Logo";

const PRIMARY_NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/resume", label: "Resume Optimizer", icon: FileText },
  { to: "/cover-letter", label: "Cover Letter", icon: FileSignature },
  { to: "/job-matcher", label: "Job Matcher", icon: Briefcase },
  { to: "/interview", label: "Interview AI", icon: Bot },
  { to: "/applications", label: "Applications", icon: ClipboardList },
  { to: "/history", label: "History", icon: History },
  { to: "/career-tools", label: "Career Tools", icon: Wrench },
];

const BOTTOM_NAV_ITEMS = [
  { to: "/profile", label: "Profile", icon: User },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({
  collapsed = false,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const reduced = useReducedMotion();

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    localStorage.removeItem("role");
    navigate("/login");
  }

  const renderNavItem = (item, isMobile, pillLayoutId) => {
    const Icon = item.icon;
    const isActive =
      location.pathname === item.to ||
      (item.to === "/resume" && location.pathname === "/upload");

    return (
      <NavLink
        key={item.to}
        to={item.to}
        title={!isMobile && collapsed ? item.label : undefined}
        onClick={() => isMobile && onCloseMobile?.()}
        className={`group relative flex min-h-[42px] items-center gap-3 rounded-[12px] px-3 py-2 text-[14px] font-medium transition-colors duration-150 ${
          isActive ? "text-ink" : "text-ink-2 hover:bg-paper hover:text-ink"
        }`}
      >
        {isActive &&
          (reduced ? (
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-[12px] border border-line bg-paper-2"
            />
          ) : (
            <motion.span
              layoutId={pillLayoutId}
              aria-hidden="true"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
              className="absolute inset-0 rounded-[12px] border border-line bg-paper-2 shadow-[0_1px_2px_rgba(13,22,38,0.04)]"
            />
          ))}
        <Icon
          size={17}
          className={`relative z-10 shrink-0 transition-colors ${
            isActive ? "text-ink" : "text-muted group-hover:text-ink"
          }`}
          aria-hidden="true"
        />
        {(isMobile || !collapsed) && (
          <span className="relative z-10 truncate">{item.label}</span>
        )}
      </NavLink>
    );
  };

  const sidebarBody = (isMobile = false) => {
    const pillId = isMobile ? "sidebar-active-mobile" : "sidebar-active-desktop";

    return (
      <>
        <div className="flex h-[68px] items-center justify-between border-b border-line px-4">
          <Link
            to="/dashboard"
            className="overflow-hidden rounded-[8px]"
            onClick={() => isMobile && onCloseMobile?.()}
          >
            <Logo subtitle={null} compact={!isMobile && collapsed} />
          </Link>
          {isMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-paper-2 hover:text-ink cursor-pointer"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <nav
          className="flex-1 space-y-1 overflow-y-auto px-3 py-5 [scrollbar-width:none]"
          aria-label="Primary workspace navigation"
        >
          {PRIMARY_NAV_ITEMS.map((item) => renderNavItem(item, isMobile, pillId))}
        </nav>

        <div className="space-y-1 border-t border-line px-3 py-3">
          {BOTTOM_NAV_ITEMS.map((item) => renderNavItem(item, isMobile, pillId))}

          <button
            type="button"
            onClick={logout}
            title={!isMobile && collapsed ? "Log out" : undefined}
            className="flex min-h-[42px] w-full items-center gap-3 rounded-[12px] border border-transparent px-3 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer"
          >
            <LogOut size={17} className="shrink-0 text-muted" aria-hidden="true" />
            {(isMobile || !collapsed) && <span>Log out</span>}
          </button>
        </div>

        {!isMobile && onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="flex min-h-[42px] items-center justify-center border-t border-line text-muted transition-colors hover:bg-paper hover:text-ink cursor-pointer"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        )}
      </>
    );
  };

  return (
    <>
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-line bg-surface transition-[width] duration-200 md:flex ${
          collapsed ? "w-[74px]" : "w-[236px]"
        }`}
      >
        {sidebarBody(false)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-line bg-surface shadow-[0_24px_60px_-20px_rgba(13,22,38,0.28)]">
            {sidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
}
