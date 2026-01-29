import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { ComingSoon } from '@/components/shared/coming-soon'

export const metadata: Metadata = {
  title: 'Live Tracking',
}

export default function DispatchTrackingPage() {
  return (
    <div className="flex flex-1 flex-col gap-6">
      <PageHeader
        title="Live Tracking"
        description="Real-time GPS tracking of all riders"
      />
      <ComingSoon
        title="Live Tracking Map"
        description="Monitor all active riders on a real-time map. View their current locations, assigned orders, and delivery progress."
        features={[
          'Interactive map view',
          'Real-time rider positions',
          'Route visualization',
          'Traffic conditions',
          'Geofencing alerts',
          'Historical route playback',
        ]}
      />
    </div>
  )
}
