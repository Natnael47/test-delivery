import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Order History',
}

export default function OrderHistoryPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Order History"
        description="View completed and cancelled orders"
      />
      <ComingSoon
        title="Order History"
        description="Access the complete history of all orders including completed deliveries, cancellations, and refunds. Search and filter by date, status, or customer."
        features={[
          'Historical order records',
          'Advanced search and filters',
          'Order analytics',
          'Export functionality',
          'Delivery receipts',
          'Customer feedback',
        ]}
        backUrl="/orders"
        backLabel="Back to Orders"
      />
    </div>
  )
}
