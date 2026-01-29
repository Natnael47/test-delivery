import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function InProgressTicketsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="In Progress" 
        description="View tickets currently being worked on"
      />
      <ComingSoon 
        title="In Progress Tickets" 
        description="Track tickets that are actively being worked on by support agents."
        features={[
          "Active ticket tracking",
          "Agent workload view",
          "Progress updates",
          "Time tracking",
          "Escalation alerts",
        ]}
      />
    </div>
  )
}
