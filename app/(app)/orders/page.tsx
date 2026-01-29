import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Orders',
}

export default function OrdersPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Order Management"
        description="View and manage all delivery orders"
      />
      <ComingSoon
        title="Order Management"
        description="View, filter, and manage all delivery orders. Track order status, assign riders, and handle customer requests."
        features={[
          'Order listing with advanced filters',
          'Real-time status updates',
          'Bulk operations',
          'Export to Excel/PDF',
          'Order details view',
          'Customer information',
        ]}
      />
    </div>
  )
}
