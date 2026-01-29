import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function AssignedOrdersPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Assigned Orders" 
        description="View and manage orders assigned to riders"
      />
      <ComingSoon 
        title="Assigned Orders Management" 
        description="Track all orders that have been assigned to riders. Monitor progress and manage reassignments when needed."
        features={[
          "View assigned orders by rider",
          "Track assignment status",
          "Reassign orders when needed",
          "Filter by assignment date",
          "Bulk reassignment tools",
        ]}
      />
    </div>
  )
}
