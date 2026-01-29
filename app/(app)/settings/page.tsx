import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Settings',
}

export default function SettingsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Settings"
        description="Configure system settings and preferences"
      />
      <ComingSoon
        title="System Settings"
        description="Configure application settings, notifications, integrations, and system preferences."
        features={[
          'General settings',
          'Notification preferences',
          'API integrations',
          'Delivery zones',
          'Pricing rules',
          'System maintenance',
        ]}
      />
    </div>
  )
}
