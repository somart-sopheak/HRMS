import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Attendance" description="Monitor daily attendance and work hours." action="Record attendance" columns={["Employee","Department","Check-in","Date","Status"]} metrics={[{label:"Present",value:"226"},{label:"Absent",value:"8"},{label:"Late",value:"6"},{label:"Remote",value:"14"}]} rows={[
{name:"Olivia Martin",meta:"EMP-001",category:"Engineering",owner:"09:02 AM",date:"Dec 9, 2026",status:"Active"},
{name:"Marcus Chen",meta:"EMP-002",category:"Product",owner:"08:54 AM",date:"Dec 9, 2026",status:"Active"},
{name:"Sophia Patel",meta:"EMP-003",category:"People",owner:"09:18 AM",date:"Dec 9, 2026",status:"Pending"},
{name:"James Wilson",meta:"EMP-004",category:"Sales",owner:"—",date:"Dec 9, 2026",status:"Approved"},
]}/> }
