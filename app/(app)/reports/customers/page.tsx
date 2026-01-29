import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function CustomerReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Customer Reports" 
        description="View customer analytics and trends"
      />
      <ComingSoon 
        title="Customer Analytics" 
        description="Analyze customer behavior and trends. Track acquisition, retention, and lifetime value metrics."
        features={[
          "Customer acquisition",
          "Retention analysis",
          "Lifetime value tracking",
          "Behavior patterns",
          "Segmentation reports",
        ]}
      />
    </div>
  )
}
