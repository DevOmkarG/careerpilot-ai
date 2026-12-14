import { useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Sidebar from "./Sidebar";
import DashboardHeader from "./DashboardHeader";

export default function DashboardLayout({ children, rightPanel, breadcrumb }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const reduced = useReducedMotion();

  return (
    <div className="flex min-h-screen bg-paper text-ink font-sans">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          onOpenMobile={() => setMobileOpen(true)}
          breadcrumb={breadcrumb}
        />

        <div className="mx-auto flex w-full max-w-[1380px] flex-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
          <main className="min-w-0 flex-1">
            {reduced ? (
              <div>{children}</div>
            ) : (
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
              >
                {children}
              </motion.div>
            )}
          </main>

          {rightPanel && (
            <aside className="hidden w-[340px] shrink-0 lg:block">{rightPanel}</aside>
          )}
        </div>
      </div>
    </div>
  );
}
