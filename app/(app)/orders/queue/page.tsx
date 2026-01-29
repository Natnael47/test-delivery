import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Order Queue',
}

export default function OrderQueuePage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Order Queue"
        description="Pending orders waiting for assignment"
      />
      <ComingSoon
        title="Order Queue"
        description="View and manage pending orders that are waiting to be assigned to riders. Prioritize urgent orders and optimize delivery routes."
        features={[
          'Queue management interface',
          'Priority sorting',
          'Quick assignment actions',
          'Estimated wait times',
          'Auto-assignment rules',
          'Batch processing',
        ]}
        backUrl="/orders"
        backLabel="Back to Orders"
      />
    </div>
  )
}
