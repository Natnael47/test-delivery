import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Order Reports',
}

export default function OrderReportsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Order Reports"
        description="Analyze order data and trends"
      />
      <ComingSoon
        title="Order Analytics"
        description="Generate comprehensive reports on order data including volumes, trends, performance metrics, and delivery statistics."
        features={[
          'Order volume charts',
          'Trend analysis',
          'Delivery time metrics',
          'Geographic distribution',
          'Customer analytics',
          'Export to PDF/Excel',
        ]}
      />
    </div>
  )
}
