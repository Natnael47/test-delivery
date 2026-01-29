// Orders API Service
// Currently using mock data, ready to be replaced with real API calls

import type { Order, ApiResponse, PaginatedResponse } from '@/lib/types/api'
import { mockOrders, getPendingOrders, getActiveOrders, getCompletedOrders } from '@/lib/mock-data/orders'

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const ordersService = {
  async getAll(page = 1, pageSize = 10): Promise<PaginatedResponse<Order>> {
    await delay(300)
    const start = (page - 1) * pageSize
    const end = start + pageSize
    const data = mockOrders.slice(start, end)
    
    return {
      data,
      total: mockOrders.length,
      page,
      pageSize,
      totalPages: Math.ceil(mockOrders.length / pageSize),
    }
  },

  async getById(id: string): Promise<ApiResponse<Order | null>> {
    await delay(200)
    const order = mockOrders.find(o => o.id === id) || null
    
    return {
      data: order,
      success: !!order,
      message: order ? undefined : 'Order not found',
    }
  },

  async getPending(): Promise<ApiResponse<Order[]>> {
    await delay(200)
    return {
      data: getPendingOrders(),
      success: true,
    }
  },

  async getActive(): Promise<ApiResponse<Order[]>> {
    await delay(200)
    return {
      data: getActiveOrders(),
      success: true,
    }
  },

  async getCompleted(): Promise<ApiResponse<Order[]>> {
    await delay(200)
    return {
      data: getCompletedOrders(),
      success: true,
    }
  },

  async create(orderData: Partial<Order>): Promise<ApiResponse<Order>> {
    await delay(500)
    const newOrder: Order = {
      id: `${mockOrders.length + 1}`,
      orderNumber: `ORD-2024-${String(mockOrders.length + 1).padStart(3, '0')}`,
      customerId: orderData.customerId || 'new-cust',
      customerName: orderData.customerName || '',
      customerPhone: orderData.customerPhone || '',
      pickupAddress: orderData.pickupAddress || '',
      deliveryAddress: orderData.deliveryAddress || '',
      packageDescription: orderData.packageDescription || '',
      status: 'pending',
      amount: orderData.amount || 0,
      deliveryFee: orderData.deliveryFee || 100,
      paymentMethod: orderData.paymentMethod || 'cash',
      paymentStatus: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    
    return {
      data: newOrder,
      success: true,
      message: 'Order created successfully',
    }
  },

  async assignRider(orderId: string, riderId: string): Promise<ApiResponse<Order>> {
    await delay(300)
    const order = mockOrders.find(o => o.id === orderId)
    
    if (!order) {
      return {
        data: null as unknown as Order,
        success: false,
        message: 'Order not found',
      }
    }
    
    return {
      data: { ...order, riderId, status: 'assigned', assignedAt: new Date().toISOString() },
      success: true,
      message: 'Rider assigned successfully',
    }
  },

  async updateStatus(orderId: string, status: Order['status']): Promise<ApiResponse<Order>> {
    await delay(300)
    const order = mockOrders.find(o => o.id === orderId)
    
    if (!order) {
      return {
        data: null as unknown as Order,
        success: false,
        message: 'Order not found',
      }
    }
    
    return {
      data: { ...order, status, updatedAt: new Date().toISOString() },
      success: true,
      message: 'Order status updated successfully',
    }
  },
}
