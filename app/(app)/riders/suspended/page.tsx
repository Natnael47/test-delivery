import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function SuspendedRidersPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Suspended Riders" 
        description="Manage suspended rider accounts"
      />
      <ComingSoon 
        title="Suspended Riders Management" 
        description="View and manage suspended rider accounts. Review suspension reasons and process reinstatement requests."
        features={[
          "View suspension history",
          "Suspension reason tracking",
          "Reinstatement workflow",
          "Appeal management",
          "Permanent ban processing",
        ]}
      />
    </div>
  )
}
