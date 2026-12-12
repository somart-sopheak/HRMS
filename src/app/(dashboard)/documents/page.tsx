import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Documents" description="Organize company and employee documents." action="Upload document" columns={["Document","Category","Owner","Updated","Status"]} metrics={[{label:"Documents",value:"1,248"},{label:"Employee",value:"684"},{label:"Company",value:"564"},{label:"Expiring",value:"22"}]} rows={[
{name:"Employee Handbook 2026",meta:"DOC-884",category:"Company policy",owner:"People Team",date:"Dec 1, 2026",status:"Active"},
{name:"Olivia Martin - Contract",meta:"DOC-771",category:"Employment",owner:"Olivia Martin",date:"Nov 28, 2026",status:"Active"},
{name:"Benefits Enrollment Guide",meta:"DOC-692",category:"Benefits",owner:"People Team",date:"Nov 15, 2026",status:"Approved"},
{name:"Work Authorization",meta:"DOC-441",category:"Compliance",owner:"Marcus Chen",date:"Oct 20, 2026",status:"Pending"},
]}/> }
