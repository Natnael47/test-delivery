import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Payments',
}

export default function PaymentsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Payment Overview"
        description="Manage payments and transactions"
      />
      <ComingSoon
        title="Payment Management"
        description="Overview of all payment transactions including collections, rider payouts, and financial summaries."
        features={[
          'Transaction history',
          'Payment analytics',
          'Revenue tracking',
          'Refund management',
          'Financial reports',
          'Payment methods',
        ]}
      />
    </div>
  )
}
