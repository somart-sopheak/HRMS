import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Performance" description="Run reviews and track employee goals." action="Start review" columns={["Employee","Review cycle","Manager","Due date","Status"]} metrics={[{label:"Review cycles",value:"4"},{label:"Completed",value:"186"},{label:"In progress",value:"62"},{label:"Avg. score",value:"4.2"}]} rows={[
{name:"Olivia Martin",meta:"EMP-001",category:"2026 Annual Review",owner:"Marcus Chen",date:"Dec 15, 2026",status:"Pending"},
{name:"Marcus Chen",meta:"EMP-002",category:"Q4 Goals",owner:"Eva Thompson",date:"Dec 12, 2026",status:"Active"},
{name:"Sophia Patel",meta:"EMP-003",category:"2026 Annual Review",owner:"Alex Morgan",date:"Dec 20, 2026",status:"Approved"},
{name:"James Wilson",meta:"EMP-004",category:"Probation Review",owner:"Noah Williams",date:"Dec 10, 2026",status:"Review"},
]}/> }
