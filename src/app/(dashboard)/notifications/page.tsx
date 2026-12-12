import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Notifications" description="Review alerts and manage communication preferences." action="Send notification" columns={["Notification","Category","Recipient","Date","Status"]} metrics={[{label:"Unread",value:"12"},{label:"This week",value:"48"},{label:"Approved",value:"38"},{label:"Preferences",value:"8"}]} rows={[
{name:"Leave request awaiting approval",meta:"NTF-884",category:"Leave",owner:"Alex Morgan",date:"12 min ago",status:"Pending"},
{name:"Payroll run completed",meta:"NTF-879",category:"Payroll",owner:"Finance team",date:"2 hr ago",status:"Approved"},
{name:"Employee onboarding checklist",meta:"NTF-862",category:"Employee",owner:"Marcus Chen",date:"Yesterday",status:"Active"},
{name:"Contract expires in 30 days",meta:"NTF-841",category:"Document",owner:"People Team",date:"Dec 7, 2026",status:"Review"},
]}/> }
