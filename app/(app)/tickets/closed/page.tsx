import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function ClosedTicketsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Closed Tickets" 
        description="View archived closed tickets"
      />
      <ComingSoon 
        title="Closed Tickets Archive" 
        description="Access archived tickets that have been closed. Search and review historical support cases."
        features={[
          "Ticket archive search",
          "Historical data access",
          "Export capabilities",
          "Trend analysis",
          "Reference for similar cases",
        ]}
      />
    </div>
  )
}
