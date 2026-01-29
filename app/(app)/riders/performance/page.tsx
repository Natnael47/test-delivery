import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Rider Performance',
}

export default function RiderPerformancePage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Rider Performance"
        description="Track and analyze rider performance metrics"
      />
      <ComingSoon
        title="Performance Analytics"
        description="Analyze rider performance with detailed metrics including delivery times, customer ratings, completion rates, and earnings."
        features={[
          'Performance scorecards',
          'Delivery time analytics',
          'Customer ratings',
          'Completion rates',
          'Earnings reports',
          'Leaderboards',
        ]}
        backUrl="/riders"
        backLabel="Back to Riders"
      />
    </div>
  )
}
