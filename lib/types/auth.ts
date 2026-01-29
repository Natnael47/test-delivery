import type { Permission, Role } from '@/lib/permissions'

// User status matching backend enum
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING_VERIFICATION'

// User profile matching backend schema
export interface UserProfile {
  firstName: string
  lastName: string
  profileImage?: string | null
  dateOfBirth?: string | null
  gender?: 'MALE' | 'FEMALE' | 'OTHER' | null
  nationalId?: string | null
  nationalIdImage?: string | null
  emergencyContactName?: string | null
  emergencyContactPhone?: string | null
}

// Address matching backend schema
export interface Address {
  id: string
  label?: string
  streetAddress: string
  city: string
  subCity?: string
  woreda?: string
  latitude?: number
  longitude?: number
  additionalDirections?: string
  isDefault: boolean
}

// User matching backend schema
export interface User {
  id: string
  email?: string
  phone: string
  status: UserStatus
  role: Role
  profile: UserProfile
  addresses?: Address[]
  createdAt: string
  updatedAt: string
  lastLoginAt?: string
  // Computed fields
  name: string // Derived from profile.firstName + profile.lastName
  avatar?: string // Derived from profile.profileImage
}

// User preferences for settings
export interface UserPreferences {
  language: 'en' | 'am' // English or Amharic
  timezone: string
  theme: 'light' | 'dark' | 'system'
  notifications: {
    email: boolean
    sms: boolean
    push: boolean
    orderUpdates: boolean
    promotions: boolean
    systemAlerts: boolean
  }
  display: {
    compactMode: boolean
    showAvatars: boolean
    dateFormat: 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD'
    timeFormat: '12h' | '24h'
  }
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  hasPermission: (permission: Permission) => boolean
  hasAnyPermission: (permissions: Permission[]) => boolean
  hasAllPermissions: (permissions: Permission[]) => boolean
  updateProfile: (profile: Partial<UserProfile>) => Promise<void>
  updatePreferences: (preferences: Partial<UserPreferences>) => Promise<void>
}
