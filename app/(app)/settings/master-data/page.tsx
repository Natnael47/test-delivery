import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function MasterDataPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Master Data" 
        description="Manage system master data and configurations"
      />
      <ComingSoon 
        title="Master Data Management" 
        description="Configure system master data including locations, categories, and standard values."
        features={[
          "Location management",
          "Category configuration",
          "Standard value lists",
          "System constants",
          "Data import/export",
        ]}
      />
    </div>
  )
}
