import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Training" description="Manage courses, enrollment, and certifications." action="Create course" columns={["Course","Category","Instructor","Schedule","Status"]} metrics={[{label:"Courses",value:"32"},{label:"Enrollments",value:"486"},{label:"Completed",value:"74%"},{label:"Certificates",value:"312"}]} rows={[
{name:"Leadership Fundamentals",meta:"TRN-101",category:"Leadership",owner:"Eva Thompson",date:"Dec 12–14",status:"Active"},
{name:"Data Privacy Essentials",meta:"TRN-118",category:"Compliance",owner:"Legal Team",date:"Dec 18",status:"Active"},
{name:"Advanced React",meta:"TRN-122",category:"Technical",owner:"Marcus Chen",date:"Jan 8–Feb 2",status:"Draft"},
{name:"Customer Excellence",meta:"TRN-084",category:"Sales",owner:"Noah Williams",date:"Nov 20, 2026",status:"Approved"},
]}/> }
