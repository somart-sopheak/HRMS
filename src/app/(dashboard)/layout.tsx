"use client";

import { useState } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="lg:hidden">
        {mobileOpen && <button aria-label="Close navigation" className="fixed inset-0 z-40 bg-slate-950/40" onClick={() => setMobileOpen(false)} />}
        <div className={cn("fixed inset-y-0 left-0 z-50 transition-transform lg:hidden", mobileOpen ? "translate-x-0" : "-translate-x-full")}>
          <AppSidebar collapsed={false} onCollapse={() => setMobileOpen(false)} />
        </div>
      </div>
      <div className="hidden lg:block"><AppSidebar collapsed={collapsed} onCollapse={() => setCollapsed((v) => !v)} /></div>
      <div className={cn("transition-[margin] duration-200", collapsed ? "lg:ml-[76px]" : "lg:ml-[260px]")}>
        <AppHeader onMenu={() => setMobileOpen(true)} />
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
