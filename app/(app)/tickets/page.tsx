import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function TicketsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="All Tickets" 
        description="View and manage all support tickets"
      />
      <ComingSoon 
        title="Ticket Management System" 
        description="Comprehensive ticket management for customer support. Track, prioritize, and resolve support requests efficiently."
        features={[
          "Ticket list with filters",
          "Priority and status management",
          "Assignment to agents",
          "SLA tracking",
          "Ticket history and notes",
        ]}
      />
    </div>
  )
}
