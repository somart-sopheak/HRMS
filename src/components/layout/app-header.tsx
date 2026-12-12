"use client";

import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Bell, ChevronDown, Menu, Moon, Search, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppHeader({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const label = pathname.split("/").filter(Boolean).at(-1)?.replaceAll("-", " ") || "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:px-6 dark:border-slate-800 dark:bg-slate-950/95">
      <Button variant="ghost" size="icon" className="mr-2 lg:hidden" onClick={onMenu} aria-label="Open navigation"><Menu size={20} /></Button>
      <div className="hidden min-w-0 sm:block">
        <p className="text-xs text-slate-400">PeopleHub / <span className="text-slate-600 dark:text-slate-300">{label.charAt(0).toUpperCase() + label.slice(1)}</span></p>
      </div>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <div className="hidden items-center rounded-lg border border-slate-200 bg-slate-50 px-3 md:flex dark:border-slate-800 dark:bg-slate-900">
          <Search size={16} className="text-slate-400" />
          <input aria-label="Global search" className="h-9 w-44 bg-transparent px-2 text-sm outline-none lg:w-64" placeholder="Search employees, reports..." />
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400 dark:border-slate-700 dark:bg-slate-950">⌘K</kbd>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </Button>
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <Bell size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500 dark:border-slate-950" />
        </Button>
        <div className="ml-1 flex items-center gap-2 border-l border-slate-200 pl-3 dark:border-slate-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">AM</div>
          <div className="hidden leading-tight xl:block"><p className="text-sm font-semibold">Alex Morgan</p><p className="text-xs text-slate-400">HR Manager</p></div>
          <ChevronDown size={14} className="hidden text-slate-400 xl:block" />
        </div>
      </div>
    </header>
  );
}
