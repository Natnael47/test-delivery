import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function PaymentAlertsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Discrepancy Alerts" 
        description="View and resolve payment discrepancies"
      />
      <ComingSoon 
        title="Payment Discrepancy Alerts" 
        description="Monitor and resolve payment discrepancies. Track mismatches between orders and payments automatically."
        features={[
          "Automatic discrepancy detection",
          "Alert notifications",
          "Resolution workflow",
          "Historical discrepancy log",
          "Pattern analysis",
        ]}
      />
    </div>
  )
}
