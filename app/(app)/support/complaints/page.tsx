import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function ComplaintsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Complaints" 
        description="Manage customer complaints"
      />
      <ComingSoon 
        title="Complaint Management" 
        description="Track and resolve customer complaints. Monitor complaint trends and improve service quality."
        features={[
          "Complaint tracking",
          "Severity categorization",
          "Resolution workflow",
          "Trend analysis",
          "Customer satisfaction follow-up",
        ]}
      />
    </div>
  )
}
