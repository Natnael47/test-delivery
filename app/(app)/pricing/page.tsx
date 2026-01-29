import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function PricingPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Pricing Rules" 
        description="Configure pricing rules for delivery services"
      />
      <ComingSoon 
        title="Pricing Rules Management" 
        description="Set up and manage pricing rules for your delivery services. Configure base rates, surcharges, and discounts."
        features={[
          "Base pricing configuration",
          "Time-based surcharges",
          "Bulk order discounts",
          "Holiday and peak pricing",
          "Corporate rate cards",
        ]}
      />
    </div>
  )
}
