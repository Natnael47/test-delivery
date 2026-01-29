import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function ActivityLogsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Activity Logs" 
        description="View user activity and audit logs"
      />
      <ComingSoon 
        title="Activity Log Viewer" 
        description="Track all user activities in the system. Monitor logins, actions, and changes for audit purposes."
        features={[
          "User activity timeline",
          "Login history",
          "Action audit trail",
          "Filter by user/action",
          "Export audit reports",
        ]}
      />
    </div>
  )
}
