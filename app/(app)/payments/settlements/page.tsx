import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Settlements',
}

export default function SettlementsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Rider Settlements"
        description="Manage rider payouts and settlements"
      />
      <ComingSoon
        title="Settlement Management"
        description="Process and track rider settlements. View pending payouts, settlement history, and manage payment schedules."
        features={[
          'Pending settlements',
          'Settlement history',
          'Batch processing',
          'Payment schedules',
          'Earnings breakdown',
          'Tax documentation',
        ]}
        backUrl="/payments"
        backLabel="Back to Payments"
      />
    </div>
  )
}
