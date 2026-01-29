import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function OpenTicketsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Open Tickets" 
        description="View tickets awaiting action"
      />
      <ComingSoon 
        title="Open Tickets Queue" 
        description="View all tickets that are open and awaiting initial response or action."
        features={[
          "Open ticket queue",
          "Quick assignment",
          "Priority sorting",
          "Age tracking",
          "First response time metrics",
        ]}
      />
    </div>
  )
}
