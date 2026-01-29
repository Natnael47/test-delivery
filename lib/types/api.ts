// API Response Types
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// Order Types
export type OrderStatus = 
  | 'pending'
  | 'assigned'
  | 'picked_up'
  | 'in_transit'
  | 'delivered'
  | 'cancelled'
  | 'returned'

export type PaymentMethod = 'cash' | 'telebirr' | 'card'

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export interface Order {
  id: string
  orderNumber: string
  customerId: string
  customerName: string
  customerPhone: string
  pickupAddress: string
  pickupLat?: number
  pickupLng?: number
  deliveryAddress: string
  deliveryLat?: number
  deliveryLng?: number
  packageDescription: string
  packageWeight?: number
  specialInstructions?: string
  status: OrderStatus
  riderId?: string
  riderName?: string
  amount: number
  deliveryFee: number
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  createdAt: string
  updatedAt: string
  assignedAt?: string
  pickedUpAt?: string
  deliveredAt?: string
  estimatedDeliveryTime?: string
}

// Rider Types
export type RiderStatus = 'available' | 'busy' | 'offline' | 'on_break'

export interface Rider {
  id: string
  name: string
  phone: string
  email: string
  status: RiderStatus
  vehicleType: 'motorcycle' | 'bicycle' | 'car'
  vehiclePlate?: string
  currentLat?: number
  currentLng?: number
  rating: number
  totalDeliveries: number
  todayDeliveries: number
  earnings: number
  todayEarnings: number
  joinedAt: string
  lastActive: string
}

// Dashboard Stats
export interface DashboardStats {
  totalOrders: number
  pendingOrders: number
  activeDeliveries: number
  completedToday: number
  availableRiders: number
  totalRiders: number
  todayRevenue: number
  monthlyRevenue: number
  averageDeliveryTime: number
  customerSatisfaction: number
}

// Activity Feed
export interface Activity {
  id: string
  type: 'order_created' | 'order_assigned' | 'order_delivered' | 'rider_online' | 'payment_received'
  message: string
  timestamp: string
  orderId?: string
  riderId?: string
}
