import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Positions" description="Manage job titles and organizational positions." action="Add position" columns={["Position","Department","Reports to","Created","Status"]} metrics={[{label:"Positions",value:"42"},{label:"Filled",value:"39"},{label:"Vacant",value:"3"},{label:"Departments",value:"8"}]} rows={[
{name:"Senior Engineer",meta:"POS-101",category:"Engineering",owner:"Engineering Manager",date:"Feb 2023",status:"Active"},
{name:"Product Manager",meta:"POS-118",category:"Product",owner:"VP Product",date:"Aug 2022",status:"Active"},
{name:"HR Specialist",meta:"POS-205",category:"People",owner:"HR Manager",date:"Jan 2024",status:"Active"},
{name:"Account Executive",meta:"POS-312",category:"Sales",owner:"Sales Director",date:"Jun 2021",status:"Review"},
]}/> }
