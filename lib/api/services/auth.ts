// Auth API Service
// Currently using mock data, ready to be replaced with real API calls

import type { User, AuthState } from '@/lib/types/auth'
import type { ApiResponse } from '@/lib/types/api'
import { mockUsers, mockCredentials } from '@/lib/mock-data/users'

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  token: string
}

export const authService = {
  async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    await delay(500)
    
    const normalizedEmail = credentials.email.toLowerCase()
    const storedPassword = mockCredentials[normalizedEmail]
    
    if (!storedPassword || storedPassword !== credentials.password) {
      return {
        data: null as unknown as LoginResponse,
        success: false,
        message: 'Invalid email or password',
      }
    }
    
    const user = mockUsers.find(u => u.email.toLowerCase() === normalizedEmail)
    
    if (!user) {
      return {
        data: null as unknown as LoginResponse,
        success: false,
        message: 'User not found',
      }
    }
    
    return {
      data: {
        user,
        token: `mock-jwt-token-${user.id}`,
      },
      success: true,
      message: 'Login successful',
    }
  },

  async logout(): Promise<ApiResponse<null>> {
    await delay(200)
    return {
      data: null,
      success: true,
      message: 'Logged out successfully',
    }
  },

  async getCurrentUser(): Promise<ApiResponse<User | null>> {
    await delay(200)
    // In a real app, this would verify the JWT token
    // For now, return null (no user)
    return {
      data: null,
      success: true,
    }
  },

  async refreshToken(): Promise<ApiResponse<{ token: string }>> {
    await delay(200)
    return {
      data: { token: 'mock-refreshed-token' },
      success: true,
    }
  },
}
