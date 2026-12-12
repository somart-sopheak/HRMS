import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Departments" description="Structure teams and reporting units." action="Add department" columns={["Department","Division","Lead","Created","Status"]} metrics={[{label:"Departments",value:"8"},{label:"Employees",value:"248"},{label:"Open positions",value:"18"},{label:"Avg. team size",value:"31"}]} rows={[
{name:"Engineering",meta:"ENG-001",category:"Technology",owner:"Marcus Chen",date:"Jan 2021",status:"Active"},
{name:"Sales",meta:"SAL-001",category:"Revenue",owner:"Noah Williams",date:"Mar 2021",status:"Active"},
{name:"People",meta:"PPL-001",category:"Corporate",owner:"Alex Morgan",date:"Jan 2021",status:"Active"},
{name:"Finance",meta:"FIN-001",category:"Corporate",owner:"Nina Rodriguez",date:"Feb 2021",status:"Active"},
]}/> }
