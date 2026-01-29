// Riders API Service
// Currently using mock data, ready to be replaced with real API calls

import type { Rider, ApiResponse, PaginatedResponse } from '@/lib/types/api'
import { mockRiders, getAvailableRiders, getBusyRiders, getOnlineRiders } from '@/lib/mock-data/riders'

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const ridersService = {
  async getAll(page = 1, pageSize = 10): Promise<PaginatedResponse<Rider>> {
    await delay(300)
    const start = (page - 1) * pageSize
    const end = start + pageSize
    const data = mockRiders.slice(start, end)
    
    return {
      data,
      total: mockRiders.length,
      page,
      pageSize,
      totalPages: Math.ceil(mockRiders.length / pageSize),
    }
  },

  async getById(id: string): Promise<ApiResponse<Rider | null>> {
    await delay(200)
    const rider = mockRiders.find(r => r.id === id) || null
    
    return {
      data: rider,
      success: !!rider,
      message: rider ? undefined : 'Rider not found',
    }
  },

  async getAvailable(): Promise<ApiResponse<Rider[]>> {
    await delay(200)
    return {
      data: getAvailableRiders(),
      success: true,
    }
  },

  async getBusy(): Promise<ApiResponse<Rider[]>> {
    await delay(200)
    return {
      data: getBusyRiders(),
      success: true,
    }
  },

  async getOnline(): Promise<ApiResponse<Rider[]>> {
    await delay(200)
    return {
      data: getOnlineRiders(),
      success: true,
    }
  },

  async updateStatus(riderId: string, status: Rider['status']): Promise<ApiResponse<Rider>> {
    await delay(300)
    const rider = mockRiders.find(r => r.id === riderId)
    
    if (!rider) {
      return {
        data: null as unknown as Rider,
        success: false,
        message: 'Rider not found',
      }
    }
    
    return {
      data: { ...rider, status, lastActive: new Date().toISOString() },
      success: true,
      message: 'Rider status updated successfully',
    }
  },

  async register(riderData: Partial<Rider>): Promise<ApiResponse<Rider>> {
    await delay(500)
    const newRider: Rider = {
      id: `rider-${mockRiders.length + 1}`,
      name: riderData.name || '',
      phone: riderData.phone || '',
      email: riderData.email || '',
      status: 'offline',
      vehicleType: riderData.vehicleType || 'motorcycle',
      vehiclePlate: riderData.vehiclePlate,
      rating: 5.0,
      totalDeliveries: 0,
      todayDeliveries: 0,
      earnings: 0,
      todayEarnings: 0,
      joinedAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
    }
    
    return {
      data: newRider,
      success: true,
      message: 'Rider registered successfully',
    }
  },
}
