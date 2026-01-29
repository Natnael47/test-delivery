import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function PendingRidersPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Pending Approval" 
        description="Review and approve rider applications"
      />
      <ComingSoon 
        title="Rider Approval Queue" 
        description="Review pending rider applications. Verify documents, check background information, and approve or reject applications."
        features={[
          "Application review queue",
          "Document verification",
          "Background check status",
          "Approve/Reject with notes",
          "Bulk approval actions",
        ]}
      />
    </div>
  )
}
