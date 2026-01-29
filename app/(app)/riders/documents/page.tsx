import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function RiderDocumentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Rider Documents" 
        description="Manage rider document verification"
      />
      <ComingSoon 
        title="Document Management" 
        description="Review and verify rider documents including licenses, IDs, and vehicle registration. Track document expiry and renewals."
        features={[
          "Document upload review",
          "Verification workflow",
          "Expiry date tracking",
          "Renewal reminders",
          "Document history log",
        ]}
      />
    </div>
  )
}
