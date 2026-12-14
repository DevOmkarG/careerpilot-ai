import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Bot,
  Briefcase,
  History,
  Settings,
  LogOut,
  FileSignature,
  Target,
  KanbanSquare,
  ChevronsLeft,
  ChevronsRight,
  Menu,
  X,
} from "lucide-react";
import Logo from "../ui/Logo";

const groups = [
  {
    label: "Overview",
    items: [{ title: "Dashboard", icon: LayoutDashboard, path: "/dashboard" }],
  },
  {
    label: "Resume",
    items: [
      { title: "Resume Optimizer", icon: FileText, path: "/resume" },
      { title: "AI Copilot", icon: Bot, path: "/copilot" },
      { title: "Cover Letter", icon: FileSignature, path: "/cover-letter" },
    ],
  },
  {
    label: "Career",
    items: [
      { title: "Job Matcher", icon: Target, path: "/job-matcher" },
      { title: "Career Tools", icon: Briefcase, path: "/career-tools" },
      { title: "Interview AI", icon: Bot, path: "/interview" },
      { title: "Applications", icon: KanbanSquare, path: "/applications" },
    ],
  },
  {
    label: "Activity",
    items: [{ title: "History", icon: History, path: "/history" }],
  },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const width = collapsed ? "w-20" : "w-64";

  const content = (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-line bg-surface transition-[width] duration-200 ${width} ${
        mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}
    >
      <div className="flex h-[68px] items-center justify-between border-b border-line px-4">
        <Logo subtitle={null} compact={collapsed} />
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-muted hover:bg-paper-2 md:hidden cursor-pointer"
          aria-label="Close menu"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5 [scrollbar-width:none]">
        {groups.map((group) => (
          <div key={group.label} className="mb-5">
            {!collapsed && (
              <p className="mb-2 px-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">
                {group.label}
              </p>
            )}
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.title}
                    to={item.path}
                    title={collapsed ? item.title : undefined}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center gap-3 rounded-[12px] border px-3 py-2 text-[14px] font-medium transition-colors ${
                        isActive
                          ? "border-line bg-paper-2 text-ink"
                          : "border-transparent text-ink-2 hover:bg-paper hover:text-ink"
                      }`
                    }
                  >
                    <Icon size={18} className="shrink-0" />
                    {!collapsed && <span className="truncate">{item.title}</span>}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-1 border-t border-line p-3">
        <button
          type="button"
          onClick={() => navigate("/settings")}
          className="flex min-h-[44px] w-full items-center gap-3 rounded-[12px] px-3 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:bg-paper hover:text-ink cursor-pointer"
        >
          <Settings size={18} className="shrink-0" />
          {!collapsed && <span>Settings</span>}
        </button>
        <button
          type="button"
          onClick={logout}
          className="flex min-h-[44px] w-full items-center gap-3 rounded-[12px] px-3 py-2 text-[14px] font-medium text-red-700 transition-colors hover:bg-red-50 cursor-pointer"
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span>Log out</span>}
        </button>
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="mt-1 hidden min-h-[40px] w-full items-center justify-center rounded-[12px] border border-line text-muted transition-colors hover:bg-paper hover:text-ink md:flex cursor-pointer"
        >
          {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
        </button>
      </div>
    </aside>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden cursor-pointer"
        aria-label="Open menu"
      >
        <Menu size={18} />
      </button>

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-ink/40 md:hidden"
        />
      )}

      {content}
      <div className={`hidden shrink-0 transition-[width] duration-200 md:block ${width}`} />
    </>
  );
}
