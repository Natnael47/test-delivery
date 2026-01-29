import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Riders',
}

export default function RidersPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Rider Management"
        description="View and manage all delivery riders"
      />
      <ComingSoon
        title="Rider Management"
        description="Manage your fleet of delivery riders. View profiles, documents, vehicle information, and employment status."
        features={[
          'Rider directory',
          'Profile management',
          'Document verification',
          'Vehicle details',
          'Contact information',
          'Status management',
        ]}
      />
    </div>
  )
}
