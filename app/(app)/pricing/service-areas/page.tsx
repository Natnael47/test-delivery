import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function ServiceAreasPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Service Areas" 
        description="Define and manage delivery service areas"
      />
      <ComingSoon 
        title="Service Areas Management" 
        description="Configure your delivery service coverage areas. Draw zones on maps and set area-specific pricing and rules."
        features={[
          "Map-based zone definition",
          "Area-specific pricing rules",
          "Coverage area restrictions",
          "Cross-zone delivery fees",
          "Service availability schedules",
        ]}
      />
    </div>
  )
}
