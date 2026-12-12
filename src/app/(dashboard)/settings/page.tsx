import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Settings" description="Configure company, policies, and system preferences." action="Add setting" columns={["Setting","Category","Owner","Updated","Status"]} metrics={[{label:"Policies",value:"28"},{label:"Branches",value:"4"},{label:"Schedules",value:"6"},{label:"Integrations",value:"3"}]} rows={[
{name:"Company Profile",meta:"SYS-001",category:"Organization",owner:"Alex Morgan",date:"Dec 8, 2026",status:"Active"},
{name:"Attendance Policy",meta:"SYS-014",category:"Time",owner:"People Team",date:"Nov 18, 2026",status:"Active"},
{name:"Payroll Settings",meta:"SYS-022",category:"Finance",owner:"Finance Team",date:"Nov 10, 2026",status:"Approved"},
{name:"Holiday Calendar",meta:"SYS-028",category:"Time",owner:"People Team",date:"Oct 30, 2026",status:"Active"},
]}/> }
