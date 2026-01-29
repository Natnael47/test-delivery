import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Roles & Permissions',
}

export default function RolesPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Roles & Permissions"
        description="Manage user roles and access permissions"
      />
      <ComingSoon
        title="Role Management"
        description="Configure system roles and their associated permissions. Create custom roles and manage access control policies."
        features={[
          'Role configuration',
          'Permission matrix',
          'Custom role creation',
          'Role assignment',
          'Access policies',
          'Audit logging',
        ]}
        backUrl="/users"
        backLabel="Back to Users"
      />
    </div>
  )
}
