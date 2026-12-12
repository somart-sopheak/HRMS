"use client";

import { useMemo, useState } from "react";
import { Download, MoreHorizontal, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const employees = [
  ["EMP-001","Olivia Martin","olivia.martin@peoplehub.com","Engineering","Senior Engineer","2023-02-14","Active","OM"],
  ["EMP-002","Marcus Chen","marcus.chen@peoplehub.com","Product","Product Manager","2022-08-01","Active","MC"],
  ["EMP-003","Sophia Patel","sophia.patel@peoplehub.com","People","HR Specialist","2024-01-08","Active","SP"],
  ["EMP-004","James Wilson","james.wilson@peoplehub.com","Sales","Account Executive","2021-06-21","On Leave","JW"],
  ["EMP-005","Nina Rodriguez","nina.rodriguez@peoplehub.com","Finance","Financial Analyst","2023-09-12","Active","NR"],
];

export default function EmployeesPage() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All departments");
  const filtered = useMemo(() => employees.filter((e) => `${e[1]} ${e[2]} ${e[0]}`.toLowerCase().includes(query.toLowerCase()) && (department === "All departments" || e[2] === department)), [query, department]);
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h1 className="text-2xl font-bold">Employees</h1><p className="mt-1 text-sm text-slate-500">Manage your people and employment records.</p></div><div className="flex gap-2"><Button variant="outline"><Download size={16}/>Export CSV</Button><Button><Plus size={16}/>Add employee</Button></div></div>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row dark:border-slate-800">
          <div className="flex h-10 items-center rounded-lg border border-slate-200 px-3 dark:border-slate-700"><Search size={16} className="text-slate-400"/><input value={query} onChange={(e) => setQuery(e.target.value)} className="ml-2 w-48 bg-transparent text-sm outline-none" placeholder="Search employees"/></div>
          <select value={department} onChange={(e) => setDepartment(e.target.value)} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900"><option>All departments</option><option>Engineering</option><option>Product</option><option>People</option><option>Sales</option><option>Finance</option></select>
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-400 dark:bg-slate-950"><tr><th className="px-5 py-3">Employee</th><th className="px-5 py-3">Department</th><th className="px-5 py-3">Position</th><th className="px-5 py-3">Hire date</th><th className="px-5 py-3">Status</th><th className="px-5 py-3"></th></tr></thead><tbody className="divide-y divide-slate-100 dark:divide-slate-800">{filtered.map((e) => <tr key={e[0]} className="hover:bg-slate-50 dark:hover:bg-slate-800/50"><td className="px-5 py-3"><div className="flex items-center"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">{e[7]}</div><div className="ml-3"><p className="font-semibold">{e[1]}</p><p className="text-xs text-slate-400">{e[0]} · {e[2]}</p></div></div></td><td className="px-5 py-3">{e[3]}</td><td className="px-5 py-3">{e[4]}</td><td className="px-5 py-3">{e[5]}</td><td className="px-5 py-3"><Badge variant={e[6] === "Active" ? "success" : "warning"}>{e[6]}</Badge></td><td className="px-5 py-3"><Button variant="ghost" size="icon" aria-label={`Actions for ${e[1]}`}><MoreHorizontal size={17}/></Button></td></tr>)}</tbody></table></div>
        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-xs text-slate-500 dark:border-slate-800"><span>{filtered.length} employees</span><div className="flex gap-1"><Button variant="outline" size="sm" disabled>Previous</Button><Button variant="outline" size="sm">Next</Button></div></div>
      </section>
    </div>
  );
}
