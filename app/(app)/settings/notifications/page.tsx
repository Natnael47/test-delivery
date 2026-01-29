import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function NotificationSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Notification Settings" 
        description="Configure notification preferences"
      />
      <ComingSoon 
        title="Notification Configuration" 
        description="Manage notification settings for different events and user groups. Configure email, SMS, and push notifications."
        features={[
          "Email notification settings",
          "SMS configuration",
          "Push notification setup",
          "Event triggers",
          "User group preferences",
        ]}
      />
    </div>
  )
}
