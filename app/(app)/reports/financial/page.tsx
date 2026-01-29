import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function FinancialReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Financial Reports" 
        description="View financial analytics and statements"
      />
      <ComingSoon 
        title="Financial Reports" 
        description="Access comprehensive financial reports. Track revenue, costs, and profitability across the business."
        features={[
          "Revenue statements",
          "Cost analysis",
          "Profit margins",
          "Cash flow tracking",
          "Financial forecasts",
        ]}
      />
    </div>
  )
}
