"use client";

import { useState } from "react";
import { Download, Filter, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export type ModuleRow = { name: string; meta: string; category: string; owner: string; date: string; status: "Active" | "Pending" | "Approved" | "Review" | "Draft" };

export function ModulePage({ title, description, action = "Create new", columns, rows, metrics }: {
  title: string; description: string; action?: string; columns: string[]; rows: ModuleRow[]; metrics: { label: string; value: string }[];
}) {
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const filtered = rows.filter((row) => `${row.name} ${row.meta} ${row.category}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-5">
      {notice && <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">{notice}</div>}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><h1 className="text-2xl font-bold">{title}</h1><p className="mt-1 text-sm text-slate-500">{description}</p></div>
        <div className="flex gap-2"><Button variant="outline" onClick={() => setNotice("CSV export has been prepared.")}><Download size={16}/>Export</Button><Button onClick={() => setNotice(`${action} dialog opened.`)}><Plus size={16}/>{action}</Button></div>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{metrics.map((metric) => <div key={metric.label} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><p className="text-xs text-slate-400">{metric.label}</p><p className="mt-1 text-xl font-bold">{metric.value}</p></div>)}</div>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row dark:border-slate-800">
          <div className="flex h-10 items-center rounded-lg border border-slate-200 px-3 dark:border-slate-700"><Search size={16} className="text-slate-400"/><input value={query} onChange={(e) => setQuery(e.target.value)} className="ml-2 w-48 bg-transparent text-sm outline-none" placeholder={`Search ${title.toLowerCase()}`}/></div>
          <Button variant="outline"><Filter size={16}/>Filters</Button>
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-400 dark:bg-slate-950"><tr>{columns.map((column) => <th key={column} className="px-5 py-3">{column}</th>)}<th /></tr></thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">{filtered.map((row) => <tr key={row.name} className="hover:bg-slate-50 dark:hover:bg-slate-800/50"><td className="px-5 py-3"><p className="font-semibold">{row.name}</p><p className="text-xs text-slate-400">{row.meta}</p></td><td className="px-5 py-3">{row.category}</td><td className="px-5 py-3">{row.owner}</td><td className="px-5 py-3">{row.date}</td><td className="px-5 py-3"><Badge variant={row.status === "Active" || row.status === "Approved" ? "success" : row.status === "Pending" ? "warning" : "default"}>{row.status}</Badge></td><td className="px-5 py-3"><Button variant="outline" size="sm" onClick={() => setNotice(`Opened ${row.name}.`)}>View</Button></td></tr>)}</tbody>
        </table></div>
        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500 dark:border-slate-800">{filtered.length} records</div>
      </section>
    </div>
  );
}
