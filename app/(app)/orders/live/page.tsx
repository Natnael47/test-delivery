import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Live Orders',
}

export default function LiveOrdersPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Live Orders"
        description="Real-time view of active deliveries"
      />
      <ComingSoon
        title="Live Orders Dashboard"
        description="Monitor all active deliveries in real-time. Track rider locations, order status, and estimated delivery times."
        features={[
          'Real-time order tracking',
          'Live map view',
          'Status updates feed',
          'ETA calculations',
          'Rider communication',
          'Issue alerts',
        ]}
        backUrl="/orders"
        backLabel="Back to Orders"
      />
    </div>
  )
}
