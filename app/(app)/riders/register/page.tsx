import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Register Rider',
}

export default function RegisterRiderPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Register Rider"
        description="Add a new rider to the system"
      />
      <ComingSoon
        title="Rider Registration"
        description="Register new delivery riders with all required information including personal details, documents, and vehicle information."
        features={[
          'Personal information form',
          'Document upload',
          'Vehicle registration',
          'Background check status',
          'Training requirements',
          'Account setup',
        ]}
        backUrl="/riders"
        backLabel="Back to Riders"
      />
    </div>
  )
}
