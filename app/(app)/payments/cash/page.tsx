import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function CashReconciliationPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Cash Reconciliation" 
        description="Track and reconcile cash payments from riders"
      />
      <ComingSoon 
        title="Cash Reconciliation" 
        description="Manage cash collections from riders. Track daily cash handovers and reconcile with delivery records."
        features={[
          "Daily cash collection tracking",
          "Rider cash balances",
          "Handover processing",
          "Discrepancy identification",
          "Cash audit reports",
        ]}
      />
    </div>
  )
}
