import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Telebirr Payments',
}

export default function TelebirrPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Telebirr Integration"
        description="Manage Telebirr mobile payments"
      />
      <ComingSoon
        title="Telebirr Payments"
        description="Manage Telebirr mobile money payments. View transactions, handle refunds, and monitor payment status."
        features={[
          'Transaction monitoring',
          'Payment verification',
          'Refund processing',
          'Balance tracking',
          'API status',
          'Error handling',
        ]}
        backUrl="/payments"
        backLabel="Back to Payments"
      />
    </div>
  )
}
