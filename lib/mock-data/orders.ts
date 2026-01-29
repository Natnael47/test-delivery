import type { Order } from '@/lib/types/api'

export const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-2024-001',
    customerId: 'cust-1',
    customerName: 'Abebe Kebede',
    customerPhone: '+251911234567',
    pickupAddress: 'Bole Road, Addis Ababa',
    deliveryAddress: 'Kazanchis, Addis Ababa',
    packageDescription: 'Electronics - Mobile Phone',
    status: 'in_transit',
    riderId: 'rider-1',
    riderName: 'Dawit Haile',
    amount: 2500,
    deliveryFee: 150,
    paymentMethod: 'telebirr',
    paymentStatus: 'paid',
    createdAt: '2024-01-29T08:00:00Z',
    updatedAt: '2024-01-29T08:45:00Z',
    assignedAt: '2024-01-29T08:15:00Z',
    pickedUpAt: '2024-01-29T08:30:00Z',
    estimatedDeliveryTime: '2024-01-29T09:30:00Z',
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-002',
    customerId: 'cust-2',
    customerName: 'Sara Tesfaye',
    customerPhone: '+251922345678',
    pickupAddress: 'Piassa, Addis Ababa',
    deliveryAddress: 'Megenagna, Addis Ababa',
    packageDescription: 'Documents',
    status: 'pending',
    amount: 500,
    deliveryFee: 100,
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    createdAt: '2024-01-29T09:00:00Z',
    updatedAt: '2024-01-29T09:00:00Z',
  },
  {
    id: '3',
    orderNumber: 'ORD-2024-003',
    customerId: 'cust-3',
    customerName: 'Yohannes Girma',
    customerPhone: '+251933456789',
    pickupAddress: 'Mexico, Addis Ababa',
    deliveryAddress: 'CMC, Addis Ababa',
    packageDescription: 'Food Delivery',
    status: 'assigned',
    riderId: 'rider-2',
    riderName: 'Mulugeta Alemu',
    amount: 350,
    deliveryFee: 80,
    paymentMethod: 'telebirr',
    paymentStatus: 'paid',
    createdAt: '2024-01-29T09:15:00Z',
    updatedAt: '2024-01-29T09:20:00Z',
    assignedAt: '2024-01-29T09:20:00Z',
  },
  {
    id: '4',
    orderNumber: 'ORD-2024-004',
    customerId: 'cust-4',
    customerName: 'Hiwot Bekele',
    customerPhone: '+251944567890',
    pickupAddress: 'Sarbet, Addis Ababa',
    deliveryAddress: 'Ayat, Addis Ababa',
    packageDescription: 'Clothing Package',
    status: 'delivered',
    riderId: 'rider-3',
    riderName: 'Tesfaye Mengistu',
    amount: 1200,
    deliveryFee: 120,
    paymentMethod: 'cash',
    paymentStatus: 'paid',
    createdAt: '2024-01-29T07:00:00Z',
    updatedAt: '2024-01-29T08:30:00Z',
    assignedAt: '2024-01-29T07:10:00Z',
    pickedUpAt: '2024-01-29T07:25:00Z',
    deliveredAt: '2024-01-29T08:30:00Z',
  },
  {
    id: '5',
    orderNumber: 'ORD-2024-005',
    customerId: 'cust-5',
    customerName: 'Meron Tadesse',
    customerPhone: '+251955678901',
    pickupAddress: 'Lebu, Addis Ababa',
    deliveryAddress: 'Gerji, Addis Ababa',
    packageDescription: 'Medicine',
    specialInstructions: 'Handle with care - fragile',
    status: 'pending',
    amount: 800,
    deliveryFee: 100,
    paymentMethod: 'telebirr',
    paymentStatus: 'pending',
    createdAt: '2024-01-29T09:30:00Z',
    updatedAt: '2024-01-29T09:30:00Z',
  },
  {
    id: '6',
    orderNumber: 'ORD-2024-006',
    customerId: 'cust-6',
    customerName: 'Solomon Assefa',
    customerPhone: '+251966789012',
    pickupAddress: 'Bole Atlas, Addis Ababa',
    deliveryAddress: 'Lideta, Addis Ababa',
    packageDescription: 'Office Supplies',
    status: 'picked_up',
    riderId: 'rider-1',
    riderName: 'Dawit Haile',
    amount: 950,
    deliveryFee: 110,
    paymentMethod: 'card',
    paymentStatus: 'paid',
    createdAt: '2024-01-29T08:45:00Z',
    updatedAt: '2024-01-29T09:15:00Z',
    assignedAt: '2024-01-29T09:00:00Z',
    pickedUpAt: '2024-01-29T09:15:00Z',
  },
]

export function getOrdersByStatus(status: Order['status']): Order[] {
  return mockOrders.filter(order => order.status === status)
}

export function getPendingOrders(): Order[] {
  return mockOrders.filter(order => order.status === 'pending')
}

export function getActiveOrders(): Order[] {
  return mockOrders.filter(order => 
    ['assigned', 'picked_up', 'in_transit'].includes(order.status)
  )
}

export function getCompletedOrders(): Order[] {
  return mockOrders.filter(order => 
    ['delivered', 'cancelled', 'returned'].includes(order.status)
  )
}
