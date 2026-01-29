import type { Metadata } from 'next'
import {
  Package,
  Truck,
  Users,
  DollarSign,
  Clock,
  CheckCircle2,
  AlertCircle,
  Star,
} from 'lucide-react'
import { PageHeader } from '@/components/shared/page-header'
import { StatCard } from '@/components/dashboard/stat-card'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { RecentOrders } from '@/components/dashboard/recent-orders'
import { RiderStatus } from '@/components/dashboard/rider-status'
import { mockDashboardStats, mockActivities } from '@/lib/mock-data/dashboard'
import { mockOrders } from '@/lib/mock-data/orders'
import { mockRiders } from '@/lib/mock-data/riders'

export const metadata: Metadata = {
  title: 'Dashboard',
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-ET', {
    style: 'currency',
    currency: 'ETB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function DashboardPage() {
  const stats = mockDashboardStats
  
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        description="Overview of your delivery operations"
      />
      
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Today's Orders"
          value={stats.completedToday + stats.pendingOrders + stats.activeDeliveries}
          description="from yesterday"
          icon={Package}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Active Deliveries"
          value={stats.activeDeliveries}
          description="orders in progress"
          icon={Truck}
        />
        <StatCard
          title="Available Riders"
          value={`${stats.availableRiders}/${stats.totalRiders}`}
          description="riders online"
          icon={Users}
        />
        <StatCard
          title="Today's Revenue"
          value={formatCurrency(stats.todayRevenue)}
          description="from yesterday"
          icon={DollarSign}
          trend={{ value: 8.2, isPositive: true }}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Pending Orders"
          value={stats.pendingOrders}
          description="awaiting assignment"
          icon={AlertCircle}
        />
        <StatCard
          title="Completed Today"
          value={stats.completedToday}
          description="successful deliveries"
          icon={CheckCircle2}
        />
        <StatCard
          title="Avg Delivery Time"
          value={`${stats.averageDeliveryTime} min`}
          description="last 7 days"
          icon={Clock}
          trend={{ value: 5, isPositive: false }}
        />
        <StatCard
          title="Customer Rating"
          value={stats.customerSatisfaction.toFixed(1)}
          description="out of 5.0"
          icon={Star}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentOrders orders={mockOrders.slice(0, 5)} />
        </div>
        <div className="flex flex-col gap-4">
          <RiderStatus riders={mockRiders} />
        </div>
      </div>

      {/* Activity Feed */}
      <div className="grid gap-4 lg:grid-cols-2">
        <ActivityFeed activities={mockActivities} />
      </div>
    </div>
  )
}
