import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Rider Status',
}

export default function DispatchRidersPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Rider Status"
        description="View current status of all riders"
      />
      <ComingSoon
        title="Rider Status Dashboard"
        description="View the real-time status of all riders including their availability, current assignments, and location. Manage rider shifts and breaks."
        features={[
          'Rider availability board',
          'Status indicators',
          'Current assignment details',
          'Shift management',
          'Break tracking',
          'Quick communication tools',
        ]}
      />
    </div>
  )
}
