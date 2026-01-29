import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Users',
}

export default function UsersPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="User Management"
        description="Manage system users and their access"
      />
      <ComingSoon
        title="User Management"
        description="View and manage all system users including administrators, call center agents, and dispatch managers."
        features={[
          'User directory',
          'Role assignments',
          'Access control',
          'Activity logs',
          'Account status',
          'Password management',
        ]}
      />
    </div>
  )
}
