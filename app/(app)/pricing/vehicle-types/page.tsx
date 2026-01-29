import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function VehicleTypesPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Vehicle Types" 
        description="Manage different vehicle types for delivery pricing and assignments"
      />
      <ComingSoon 
        title="Vehicle Types Management" 
        description="Configure and manage vehicle types for your delivery service. Set pricing rules, capacity limits, and availability for each vehicle type."
        features={[
          "Add/Edit/Delete vehicle types",
          "Set pricing rules per vehicle",
          "Capacity and dimension specifications",
          "Vehicle type availability scheduling",
          "Icon and display settings",
        ]}
      />
    </div>
  )
}
