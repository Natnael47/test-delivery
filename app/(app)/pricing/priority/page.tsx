import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function PriorityPricingPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Priority Pricing" 
        description="Set up pricing for express and priority deliveries"
      />
      <ComingSoon 
        title="Priority Pricing Configuration" 
        description="Configure pricing multipliers for priority and express delivery options. Set up different service levels with corresponding rates."
        features={[
          "Express delivery surcharges",
          "Same-day delivery pricing",
          "Scheduled delivery discounts",
          "VIP customer rates",
          "Time-sensitive multipliers",
        ]}
      />
    </div>
  )
}
