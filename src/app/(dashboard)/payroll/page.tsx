import { ModulePage } from "@/components/shared/module-page";
export default function Page() { return <ModulePage title="Payroll" description="Manage salary processing and payslip records." action="Run payroll" columns={["Payroll period","Department","Employees","Processed","Status"]} metrics={[{label:"Gross payroll",value:"$1.42M"},{label:"Net payroll",value:"$1.08M"},{label:"Deductions",value:"$340K"},{label:"Pending",value:"3"}]} rows={[
{name:"November 2026",meta:"PAY-2026-11",category:"Company-wide",owner:"248",date:"Nov 30, 2026",status:"Approved"},
{name:"October 2026",meta:"PAY-2026-10",category:"Company-wide",owner:"244",date:"Oct 31, 2026",status:"Approved"},
{name:"September 2026",meta:"PAY-2026-09",category:"Company-wide",owner:"241",date:"Sep 30, 2026",status:"Approved"},
{name:"December 2026",meta:"PAY-2026-12",category:"Company-wide",owner:"248",date:"Dec 31, 2026",status:"Draft"},
]}/> }
