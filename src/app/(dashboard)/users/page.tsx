import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="User Management" description="Manage system users, roles, and permissions." action="Invite user" columns={["User","Role","Department","Last active","Status"]} metrics={[{label:"Users",value:"84"},{label:"Administrators",value:"6"},{label:"Managers",value:"24"},{label:"Inactive",value:"3"}]} rows={[
{name:"Alex Morgan",meta:"alex@peoplehub.com",category:"HR Manager",owner:"People",date:"Now",status:"Active"},
{name:"Marcus Chen",meta:"marcus@peoplehub.com",category:"Department Manager",owner:"Engineering",date:"18 min ago",status:"Active"},
{name:"Nina Rodriguez",meta:"nina@peoplehub.com",category:"Payroll Admin",owner:"Finance",date:"Yesterday",status:"Active"},
{name:"Eva Thompson",meta:"eva@peoplehub.com",category:"Viewer",owner:"Executive",date:"Nov 30, 2026",status:"Review"},
]}/> }
