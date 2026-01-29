// Dashboard API Service
// Currently using mock data, ready to be replaced with real API calls

import type { DashboardStats, Activity, ApiResponse } from '@/lib/types/api'
import { mockDashboardStats, mockActivities, revenueChartData, orderStatusData } from '@/lib/mock-data/dashboard'

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const dashboardService = {
  async getStats(): Promise<ApiResponse<DashboardStats>> {
    await delay(300)
    return {
      data: mockDashboardStats,
      success: true,
    }
  },

  async getRecentActivity(limit = 10): Promise<ApiResponse<Activity[]>> {
    await delay(200)
    return {
      data: mockActivities.slice(0, limit),
      success: true,
    }
  },

  async getRevenueChart(): Promise<ApiResponse<typeof revenueChartData>> {
    await delay(200)
    return {
      data: revenueChartData,
      success: true,
    }
  },

  async getOrderStatusChart(): Promise<ApiResponse<typeof orderStatusData>> {
    await delay(200)
    return {
      data: orderStatusData,
      success: true,
    }
  },
}
