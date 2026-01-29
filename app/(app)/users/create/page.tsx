import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Create User',
}

export default function CreateUserPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Create User"
        description="Add a new user to the system"
      />
      <ComingSoon
        title="User Registration"
        description="Create new system users with specific roles and permissions. Set up their access levels and contact information."
        features={[
          'User information form',
          'Role selection',
          'Permission assignment',
          'Email verification',
          'Initial password setup',
          'Welcome notification',
        ]}
        backUrl="/users"
        backLabel="Back to Users"
      />
    </div>
  )
}
