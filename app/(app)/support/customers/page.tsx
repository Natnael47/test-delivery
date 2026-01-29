import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Customers" 
        description="Manage customer profiles and history"
      />
      <ComingSoon 
        title="Customer Management" 
        description="View and manage customer profiles. Access order history, support interactions, and customer preferences."
        features={[
          "Customer profiles",
          "Order history",
          "Support interaction log",
          "Customer preferences",
          "Loyalty tracking",
        ]}
      />
    </div>
  )
}
