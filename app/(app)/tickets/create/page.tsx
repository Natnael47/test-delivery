import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function CreateTicketPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Create Ticket" 
        description="Create a new support ticket"
      />
      <ComingSoon 
        title="Create New Ticket" 
        description="Create a new support ticket for customer issues. Link to orders, riders, or other relevant records."
        features={[
          "Ticket creation form",
          "Order/Customer linking",
          "Priority selection",
          "Category assignment",
          "File attachments",
        ]}
      />
    </div>
  )
}
