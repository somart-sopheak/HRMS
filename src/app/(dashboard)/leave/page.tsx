import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Leave Management" description="Review requests, balances, and leave calendars." action="New request" columns={["Employee","Leave type","Duration","Requested","Status"]} metrics={[{label:"Pending",value:"11"},{label:"Approved",value:"48"},{label:"On leave today",value:"14"},{label:"Avg. balance",value:"12 days"}]} rows={[
{name:"Olivia Martin",meta:"EMP-001",category:"Annual leave",owner:"Dec 15–17",date:"Dec 8, 2026",status:"Pending"},
{name:"Marcus Chen",meta:"EMP-002",category:"Sick leave",owner:"Dec 9",date:"Dec 9, 2026",status:"Approved"},
{name:"Sophia Patel",meta:"EMP-003",category:"Annual leave",owner:"Jan 3–7",date:"Dec 7, 2026",status:"Review"},
{name:"James Wilson",meta:"EMP-004",category:"Personal leave",owner:"Dec 11",date:"Dec 6, 2026",status:"Approved"},
]}/> }
