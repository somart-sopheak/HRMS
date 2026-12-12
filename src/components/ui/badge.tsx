import { cn } from "@/lib/utils";

export function Badge({ className, children, variant = "default" }: { className?: string; children: React.ReactNode; variant?: "default" | "success" | "warning" | "danger" }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
      variant === "default" && "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
      variant === "success" && "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
      variant === "warning" && "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
      variant === "danger" && "bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-400",
      className)}>{children}</span>
  );
}
