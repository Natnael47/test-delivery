import type { DashboardStats, Activity } from '@/lib/types/api'

export const mockDashboardStats: DashboardStats = {
  totalOrders: 15420,
  pendingOrders: 23,
  activeDeliveries: 45,
  completedToday: 156,
  availableRiders: 12,
  totalRiders: 35,
  todayRevenue: 48500,
  monthlyRevenue: 1250000,
  averageDeliveryTime: 35,
  customerSatisfaction: 4.7,
}

export const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'order_delivered',
    message: 'Order #ORD-2024-004 delivered successfully',
    timestamp: '2024-01-29T09:30:00Z',
    orderId: '4',
    riderId: 'rider-3',
  },
  {
    id: '2',
    type: 'payment_received',
    message: 'Payment received for Order #ORD-2024-003 via Telebirr',
    timestamp: '2024-01-29T09:20:00Z',
    orderId: '3',
  },
  {
    id: '3',
    type: 'order_assigned',
    message: 'Order #ORD-2024-003 assigned to Mulugeta Alemu',
    timestamp: '2024-01-29T09:20:00Z',
    orderId: '3',
    riderId: 'rider-2',
  },
  {
    id: '4',
    type: 'order_created',
    message: 'New order #ORD-2024-005 created',
    timestamp: '2024-01-29T09:15:00Z',
    orderId: '5',
  },
  {
    id: '5',
    type: 'rider_online',
    message: 'Tesfaye Mengistu is now available',
    timestamp: '2024-01-29T09:00:00Z',
    riderId: 'rider-3',
  },
  {
    id: '6',
    type: 'order_delivered',
    message: 'Order #ORD-2024-001 picked up by rider',
    timestamp: '2024-01-29T08:45:00Z',
    orderId: '1',
    riderId: 'rider-1',
  },
  {
    id: '7',
    type: 'order_created',
    message: 'New order #ORD-2024-002 created',
    timestamp: '2024-01-29T09:00:00Z',
    orderId: '2',
  },
  {
    id: '8',
    type: 'payment_received',
    message: 'Cash payment collected for Order #ORD-2024-004',
    timestamp: '2024-01-29T08:30:00Z',
    orderId: '4',
  },
]

export const revenueChartData = [
  { name: 'Mon', revenue: 45000, orders: 120 },
  { name: 'Tue', revenue: 52000, orders: 145 },
  { name: 'Wed', revenue: 48000, orders: 132 },
  { name: 'Thu', revenue: 61000, orders: 168 },
  { name: 'Fri', revenue: 55000, orders: 155 },
  { name: 'Sat', revenue: 67000, orders: 189 },
  { name: 'Sun', revenue: 48500, orders: 156 },
]

export const orderStatusData = [
  { name: 'Pending', value: 23, color: '#f59e0b' },
  { name: 'In Progress', value: 45, color: '#3b82f6' },
  { name: 'Completed', value: 156, color: '#22c55e' },
  { name: 'Cancelled', value: 8, color: '#ef4444' },
]
