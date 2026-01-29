import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function DistancePricingPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Distance Pricing" 
        description="Configure pricing based on delivery distance"
      />
      <ComingSoon 
        title="Distance Pricing Configuration" 
        description="Set up distance-based pricing tiers. Configure rates per kilometer and distance brackets for accurate delivery pricing."
        features={[
          "Distance bracket configuration",
          "Per-kilometer rate settings",
          "Minimum and maximum distance limits",
          "Zone-based distance pricing",
          "Traffic adjustment factors",
        ]}
      />
    </div>
  )
}
