import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Shifts" description="Create schedules and assign working shifts." action="Create shift" columns={["Shift","Team","Schedule","Manager","Status"]} metrics={[{label:"Active shifts",value:"6"},{label:"Assigned",value:"221"},{label:"Unassigned",value:"27"},{label:"Coverage",value:"89%"}]} rows={[
{name:"Standard Office",meta:"SHIFT-01",category:"All departments",owner:"Alex Morgan",date:"08:30–17:30",status:"Active"},
{name:"Morning",meta:"SHIFT-02",category:"Operations",owner:"Nina Rodriguez",date:"06:00–14:00",status:"Active"},
{name:"Night",meta:"SHIFT-03",category:"Support",owner:"Marcus Chen",date:"22:00–06:00",status:"Active"},
{name:"Flexible",meta:"SHIFT-04",category:"Engineering",owner:"Olivia Martin",date:"Core 10:00–16:00",status:"Review"},
]}/> }
