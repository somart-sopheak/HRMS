import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Reports & Analytics" description="Build workforce reports and export insights." action="Create report" columns={["Report","Category","Owner","Generated","Status"]} metrics={[{label:"Reports",value:"46"},{label:"Scheduled",value:"12"},{label:"Generated today",value:"8"},{label:"Exports",value:"128"}]} rows={[
{name:"Monthly Headcount",meta:"RPT-201",category:"Employee",owner:"People Analytics",date:"Dec 9, 2026",status:"Active"},
{name:"Attendance Summary",meta:"RPT-198",category:"Attendance",owner:"Operations",date:"Dec 8, 2026",status:"Approved"},
{name:"Payroll Cost Analysis",meta:"RPT-192",category:"Payroll",owner:"Finance",date:"Dec 1, 2026",status:"Active"},
{name:"Hiring Funnel",meta:"RPT-181",category:"Recruitment",owner:"Talent Team",date:"Nov 30, 2026",status:"Review"},
]}/> }
