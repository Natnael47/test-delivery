import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function StaffManagementPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Staff Management" 
        description="Manage staff members and their assignments"
      />
      <ComingSoon 
        title="Staff Management" 
        description="Manage staff members, schedules, and team assignments. Track performance and handle shift management."
        features={[
          "Staff directory",
          "Shift scheduling",
          "Team assignments",
          "Performance tracking",
          "Attendance management",
        ]}
      />
    </div>
  )
}
