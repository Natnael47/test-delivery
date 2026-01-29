import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function ResolvedTicketsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Resolved Tickets" 
        description="View tickets that have been resolved"
      />
      <ComingSoon 
        title="Resolved Tickets" 
        description="Browse tickets that have been resolved. Review resolution details and reopen if needed."
        features={[
          "Resolution history",
          "Resolution time metrics",
          "Customer feedback",
          "Reopen capability",
          "Resolution analytics",
        ]}
      />
    </div>
  )
}
