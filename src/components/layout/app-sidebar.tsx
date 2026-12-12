"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Users, Building2, BriefcaseBusiness, Clock3,
  CalendarDays, Plane, WalletCards, UserRoundSearch, ChartNoAxesCombined,
  GraduationCap, FolderOpen, BarChart3, Bell, ShieldCheck, Settings,
  ChevronDown, ChevronLeft, PanelLeftClose, PanelsTopLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

const groups = [
  { title: "MAIN", items: [{ label: "Dashboard", href: "/dashboard", icon: LayoutDashboard }] },
  { title: "PEOPLE", items: [
    { label: "Employees", href: "/employees", icon: Users },
    { label: "Departments", href: "/departments", icon: Building2 },
    { label: "Positions", href: "/positions", icon: BriefcaseBusiness },
  ] },
  { title: "TIME MANAGEMENT", items: [
    { label: "Attendance", href: "/attendance", icon: Clock3 },
    { label: "Shifts", href: "/shifts", icon: CalendarDays },
    { label: "Leave Management", href: "/leave", icon: Plane },
  ] },
  { title: "FINANCE", items: [
    { label: "Payroll", href: "/payroll", icon: WalletCards },
  ] },
  { title: "TALENT", items: [
    { label: "Recruitment", href: "/recruitment", icon: UserRoundSearch },
    { label: "Performance", href: "/performance", icon: ChartNoAxesCombined },
    { label: "Training", href: "/training", icon: GraduationCap },
  ] },
  { title: "RESOURCES", items: [
    { label: "Documents", href: "/documents", icon: FolderOpen },
    { label: "Reports", href: "/reports", icon: BarChart3 },
  ] },
  { title: "SYSTEM", items: [
    { label: "Notifications", href: "/notifications", icon: Bell },
    { label: "Users & Roles", href: "/users", icon: ShieldCheck },
    { label: "Settings", href: "/settings", icon: Settings },
  ] },
];

export function AppSidebar({ collapsed, onCollapse }: { collapsed: boolean; onCollapse: () => void }) {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = useState<string[]>(["MAIN", "PEOPLE", "TIME MANAGEMENT", "FINANCE", "TALENT", "RESOURCES", "SYSTEM"]);

  return (
    <aside className={cn("fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200 bg-white transition-[width] duration-200 dark:border-slate-800 dark:bg-slate-950", collapsed ? "w-[76px]" : "w-[260px]")}>
      <div className="flex h-16 items-center border-b border-slate-100 px-5 dark:border-slate-800">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white"><PanelsTopLeft size={19} /></div>
        {!collapsed && <span className="ml-3 text-lg font-bold tracking-tight text-slate-900 dark:text-white">PeopleHub</span>}
        <button onClick={onCollapse} className="ml-auto hidden h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 lg:flex dark:hover:bg-slate-800" aria-label="Collapse sidebar">
          {collapsed ? <ChevronLeft className="rotate-180" size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {groups.map((group) => (
          <div key={group.title} className="mb-3">
            {!collapsed && (
              <button onClick={() => setOpenGroups((v) => v.includes(group.title) ? v.filter((x) => x !== group.title) : [...v, group.title])}
                className="mb-1 flex w-full items-center px-2 py-1 text-[10px] font-bold tracking-[0.14em] text-slate-400">
                {group.title}<ChevronDown className={cn("ml-auto transition-transform", openGroups.includes(group.title) ? "" : "-rotate-90")} size={13} />
              </button>
            )}
            {(collapsed || openGroups.includes(group.title)) && group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} title={collapsed ? item.label : undefined}
                  className={cn("mb-1 flex h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors",
                    collapsed && "justify-center",
                    active ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white")}>
                  <Icon size={18} className="shrink-0" />
                  {!collapsed && <span className="ml-3">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
