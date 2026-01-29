import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function MyTicketsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="My Tickets" 
        description="View tickets assigned to you"
      />
      <ComingSoon 
        title="My Assigned Tickets" 
        description="View all tickets currently assigned to you. Manage your workload and track your performance."
        features={[
          "Personal ticket queue",
          "Workload management",
          "Performance metrics",
          "Quick status updates",
          "Priority management",
        ]}
      />
    </div>
  )
}
