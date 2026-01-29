import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function CustomReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Custom Reports" 
        description="Build and save custom reports"
      />
      <ComingSoon 
        title="Custom Report Builder" 
        description="Create custom reports with your own metrics and filters. Save and schedule reports for regular delivery."
        features={[
          "Drag-and-drop report builder",
          "Custom metrics selection",
          "Advanced filtering",
          "Scheduled report delivery",
          "Export in multiple formats",
        ]}
      />
    </div>
  )
}
