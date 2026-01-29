import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Assign Orders',
}

export default function DispatchAssignPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Assign Orders"
        description="Assign pending orders to available riders"
      />
      <ComingSoon
        title="Order Assignment"
        description="Manually or automatically assign orders to riders based on location, availability, and workload. Optimize routes for efficiency."
        features={[
          'Drag-and-drop assignment',
          'Auto-assignment algorithm',
          'Route optimization',
          'Workload balancing',
          'Proximity matching',
          'Batch assignment',
        ]}
      />
    </div>
  )
}
