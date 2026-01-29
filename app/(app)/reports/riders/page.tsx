import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function RiderReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Rider Reports" 
        description="View rider performance and analytics"
      />
      <ComingSoon 
        title="Rider Performance Reports" 
        description="Analyze rider performance metrics. Track deliveries, ratings, and efficiency across the fleet."
        features={[
          "Performance rankings",
          "Delivery statistics",
          "Rating analysis",
          "Efficiency metrics",
          "Comparative reports",
        ]}
      />
    </div>
  )
}
