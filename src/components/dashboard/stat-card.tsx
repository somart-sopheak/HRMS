import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({ title, value, change, icon: Icon, tone = "blue" }: { title: string; value: string; change: string; icon: LucideIcon; tone?: "blue" | "emerald" | "amber" | "rose" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400",
    rose: "bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-400",
  };
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between">
        <div><p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p><p className="mt-2 text-2xl font-bold tracking-tight">{value}</p></div>
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", tones[tone])}><Icon size={20} /></div>
      </div>
      <p className="mt-3 text-xs"><span className={cn(change.startsWith("+") ? "font-semibold text-emerald-600" : "font-semibold text-rose-600")}>{change}</span><span className="ml-1 text-slate-400">vs last month</span></p>
    </div>
  );
}
