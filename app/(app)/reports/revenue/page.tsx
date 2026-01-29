import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Revenue Reports',
}

export default function RevenueReportsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Revenue Reports"
        description="Track revenue and financial performance"
      />
      <ComingSoon
        title="Revenue Analytics"
        description="Monitor financial performance with detailed revenue reports, profit margins, and cost analysis."
        features={[
          'Revenue dashboards',
          'Profit margins',
          'Cost breakdown',
          'Payment method analysis',
          'Commission reports',
          'Financial forecasting',
        ]}
      />
    </div>
  )
}
