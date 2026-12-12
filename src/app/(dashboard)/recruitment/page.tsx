import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Recruitment" description="Track open roles and candidate pipelines." action="Create vacancy" columns={["Role","Department","Hiring lead","Opening date","Status"]} metrics={[{label:"Open roles",value:"18"},{label:"Candidates",value:"342"},{label:"Interviews",value:"28"},{label:"Offers",value:"7"}]} rows={[
{name:"Senior Frontend Engineer",meta:"JOB-1024",category:"Engineering",owner:"Marcus Chen",date:"Nov 28, 2026",status:"Active"},
{name:"Account Executive",meta:"JOB-1018",category:"Sales",owner:"Noah Williams",date:"Nov 20, 2026",status:"Active"},
{name:"People Operations Analyst",meta:"JOB-1012",category:"People",owner:"Alex Morgan",date:"Nov 14, 2026",status:"Review"},
{name:"Financial Controller",meta:"JOB-1009",category:"Finance",owner:"Nina Rodriguez",date:"Nov 6, 2026",status:"Approved"},
]}/> }
