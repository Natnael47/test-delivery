import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Create Order',
}

export default function CreateOrderPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Create Order"
        description="Create a new delivery order"
      />
      <ComingSoon
        title="Create New Order"
        description="Create a new delivery order with all the necessary details including pickup and delivery addresses, package information, and special instructions."
        features={[
          'Customer information form',
          'Pickup location with map',
          'Delivery address validation',
          'Package details and pricing',
          'Special instructions',
          'Payment method selection',
        ]}
        backUrl="/orders"
        backLabel="Back to Orders"
      />
    </div>
  )
}
