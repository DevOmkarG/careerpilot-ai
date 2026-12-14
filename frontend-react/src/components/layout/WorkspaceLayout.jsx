import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  FileSignature,
  Briefcase,
  Bot,
  ClipboardList,
  History,
  Wrench,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import TokenBadge from "../subscription/TokenBadge";
import Logo from "../ui/Logo";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/resume", label: "Resume Optimizer", icon: FileText },
  { to: "/cover-letter", label: "Cover Letter", icon: FileSignature },
  { to: "/job-matcher", label: "Job Matcher", icon: Briefcase },
  { to: "/interview", label: "Interview AI", icon: Bot },
  { to: "/applications", label: "Applications", icon: ClipboardList },
  { to: "/history", label: "History", icon: History },
  { to: "/career-tools", label: "Career Tools", icon: Wrench },
];

export default function WorkspaceLayout({ children, rightPanel }) {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const name = typeof window !== "undefined" ? localStorage.getItem("name") : null;

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    navigate("/login");
  }

  const navLinkClass = ({ isActive }) =>
    `flex min-h-[44px] items-center gap-3 rounded-[12px] border px-3 py-2 text-[14px] font-medium transition-colors ${
      isActive
        ? "border-line bg-paper-2 text-ink"
        : "border-transparent text-ink-2 hover:bg-paper hover:text-ink"
    }`;

  const sidebarBody = (isMobile = false) => (
    <>
      <div className="flex h-[68px] items-center justify-between border-b border-line px-4">
        <Link
          to="/dashboard"
          className="overflow-hidden"
          onClick={() => isMobile && setMobileOpen(false)}
        >
          <Logo subtitle={null} compact={!isMobile && collapsed} />
        </Link>
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted hover:bg-paper-2 hover:text-ink cursor-pointer"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Workspace">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              title={!isMobile && collapsed ? item.label : undefined}
              onClick={() => isMobile && setMobileOpen(false)}
              className={navLinkClass}
            >
              <Icon size={18} className="shrink-0" />
              {(isMobile || !collapsed) && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-line px-3 py-3">
        <NavLink
          to="/profile"
          title={!isMobile && collapsed ? "Profile" : undefined}
          onClick={() => isMobile && setMobileOpen(false)}
          className={navLinkClass}
        >
          <User size={18} className="shrink-0" />
          {(isMobile || !collapsed) && <span>Profile</span>}
        </NavLink>
        <NavLink
          to="/settings"
          title={!isMobile && collapsed ? "Settings" : undefined}
          onClick={() => isMobile && setMobileOpen(false)}
          className={navLinkClass}
        >
          <Settings size={18} className="shrink-0" />
          {(isMobile || !collapsed) && <span>Settings</span>}
        </NavLink>
        <button
          type="button"
          onClick={logout}
          title={!isMobile && collapsed ? "Log out" : undefined}
          className="flex min-h-[44px] w-full items-center gap-3 rounded-[12px] border border-transparent px-3 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer"
        >
          <LogOut size={18} className="shrink-0" />
          {(isMobile || !collapsed) && <span>Log out</span>}
        </button>
      </div>

      {!isMobile && (
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex min-h-[44px] items-center justify-center border-t border-line text-muted transition-colors hover:bg-paper hover:text-ink cursor-pointer"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      )}
    </>
  );

  return (
    <div className="flex min-h-screen bg-paper text-ink font-sans">
      {/* Desktop sidebar */}
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-line bg-surface transition-[width] duration-200 md:flex ${
          collapsed ? "w-[74px]" : "w-64"
        }`}
      >
        {sidebarBody(false)}
      </aside>

      {/* Mobile sidebar drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-line bg-surface">
            {sidebarBody(true)}
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-line bg-paper/90 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden cursor-pointer"
            >
              <Menu size={18} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <TokenBadge />
            <Link
              to="/profile"
              className="flex min-h-[40px] items-center gap-2.5 rounded-full border border-line bg-surface py-1 pl-1.5 pr-3.5 transition-colors hover:bg-paper-2"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[12px] font-semibold text-white">
                {(name || "G")[0].toUpperCase()}
              </span>
              <span className="max-w-[120px] truncate text-[13.5px] font-medium text-ink">
                {name || "Guest"}
              </span>
            </Link>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 p-4 sm:p-6 lg:p-8">
          <main className="min-w-0 flex-1">{children}</main>
          {rightPanel && (
            <aside className="hidden w-[340px] shrink-0 lg:block">{rightPanel}</aside>
          )}
        </div>
      </div>
    </div>
  );
}
