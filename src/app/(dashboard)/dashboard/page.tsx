"use client";

import { useState } from "react";
import { Users, UserCheck, UserX, CalendarClock, Plus, UserPlus, Plane, Download, CheckCircle2 } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { StatCard } from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const attendance = [
  { month: "Jan", present: 88, absent: 12 }, { month: "Feb", present: 91, absent: 9 },
  { month: "Mar", present: 89, absent: 11 }, { month: "Apr", present: 94, absent: 6 },
  { month: "May", present: 92, absent: 8 }, { month: "Jun", present: 96, absent: 4 },
];
const departments = [
  { name: "Engineering", value: 86, color: "#2563eb" }, { name: "Sales", value: 64, color: "#60a5fa" },
  { name: "Operations", value: 48, color: "#93c5fd" }, { name: "People", value: 32, color: "#bfdbfe" },
  { name: "Finance", value: 24, color: "#dbeafe" },
];
const activities = [
  { name: "Olivia Martin", action: "submitted a leave request", time: "12 min ago", initials: "OM" },
  { name: "Marcus Chen", action: "completed onboarding", time: "38 min ago", initials: "MC" },
  { name: "Sophia Patel", action: "updated payroll details", time: "1 hr ago", initials: "SP" },
];

export default function DashboardPage() {
  const [period, setPeriod] = useState("This month");
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><h1 className="text-xl font-bold tracking-tight sm:text-2xl">Good morning, Alex</h1><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Tuesday, December 9 · Here is today&apos;s workforce overview.</p></div>
        <div className="flex gap-2">
          <select value={period} onChange={(e) => setPeriod(e.target.value)} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" aria-label="Dashboard period">
            <option>This month</option><option>Last month</option><option>This quarter</option>
          </select>
          <Button><Plus size={16} /> Quick action</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Employees" value="248" change="+12" icon={Users} />
        <StatCard title="Present Today" value="226" change="+4.2%" icon={UserCheck} tone="emerald" />
        <StatCard title="Absent Today" value="8" change="-2.1%" icon={UserX} tone="rose" />
        <StatCard title="On Leave" value="14" change="+3" icon={CalendarClock} tone="amber" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[2fr_1fr]">
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-5 flex items-center justify-between"><div><h2 className="font-semibold">Attendance Trend</h2><p className="text-xs text-slate-400">Monthly attendance percentage</p></div><Badge variant="success">94.3% average</Badge></div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendance}>
                <defs><linearGradient id="attendance" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563eb" stopOpacity={0.25}/><stop offset="95%" stopColor="#2563eb" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#94a3b8" }} /><YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#94a3b8" }} /><Tooltip /><Area type="monotone" dataKey="present" stroke="#2563eb" strokeWidth={2} fill="url(#attendance)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-semibold">Department Distribution</h2><p className="text-xs text-slate-400">Employees by department</p>
          <div className="mt-2 h-48"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={departments} dataKey="value" innerRadius={52} outerRadius={76} paddingAngle={3}>{departments.map((d) => <Cell key={d.name} fill={d.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">{departments.map((d) => <div key={d.name} className="flex items-center text-xs text-slate-500"><span className="mr-2 h-2 w-2 rounded-full" style={{ background: d.color }} />{d.name}<b className="ml-auto text-slate-800 dark:text-slate-200">{d.value}</b></div>)}</div>
        </section>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.4fr_1fr_1fr]">
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Recent Activity</h2><Button variant="ghost" size="sm">View all</Button></div>
          <div className="space-y-4">{activities.map((item) => <div key={item.name} className="flex items-center"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item.initials}</div><div className="ml-3 min-w-0"><p className="truncate text-sm"><b>{item.name}</b> <span className="text-slate-500">{item.action}</span></p><p className="mt-0.5 text-xs text-slate-400">{item.time}</p></div></div>)}</div>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-semibold">Quick Actions</h2><div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="outline" className="h-16 flex-col gap-1"><UserPlus size={18}/>Add employee</Button>
            <Button variant="outline" className="h-16 flex-col gap-1"><Plane size={18}/>Leave request</Button>
            <Button variant="outline" className="h-16 flex-col gap-1"><Download size={18}/>Export report</Button>
            <Button variant="outline" className="h-16 flex-col gap-1"><CheckCircle2 size={18}/>Approve leave</Button>
          </div>
        </section>
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-semibold">Pending Approvals</h2><div className="mt-4 space-y-3">
            {[["Annual leave","Olivia Martin","2 days"],["Expense claim","Marcus Chen","$420"],["Timesheet","Sophia Patel","Nov 2026"]].map((a) => <div key={a[0]} className="flex items-center rounded-lg border border-slate-100 p-3 dark:border-slate-800"><div className="min-w-0 flex-1"><p className="text-sm font-medium">{a[0]}</p><p className="text-xs text-slate-400">{a[1]} · {a[2]}</p></div><Button size="sm" variant="outline">Review</Button></div>)}
          </div>
        </section>
      </div>
    </div>
  );
}
