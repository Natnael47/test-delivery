import { PageHeader } from "@/components/shared/page-header"
import { ComingSoon } from "@/components/shared/coming-soon"

export default function DispatchBoardPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Dispatch Board" 
        description="Manage order dispatch and rider assignments"
      />
      <ComingSoon 
        title="Dispatch Board" 
        description="Visual dispatch board for managing order assignments. Drag and drop orders to riders and optimize delivery routes."
        features={[
          "Kanban-style dispatch board",
          "Drag and drop assignments",
          "Real-time rider availability",
          "Route optimization suggestions",
          "Batch assignment tools",
        ]}
      />
    </div>
  )
}
