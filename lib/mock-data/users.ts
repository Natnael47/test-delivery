import type { User, UserPreferences } from '@/lib/types/auth'
import type { Role } from '@/lib/permissions'

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'superadmin@atisure.com',
    phone: '+251911111111',
    status: 'ACTIVE',
    role: 'SUPER_ADMIN',
    profile: {
      firstName: 'Super',
      lastName: 'Admin',
      profileImage: null,
    },
    name: 'Super Admin',
    avatar: undefined,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    lastLoginAt: '2024-01-15T08:30:00Z',
  },
  {
    id: '2',
    email: 'admin@atisure.com',
    phone: '+251922222222',
    status: 'ACTIVE',
    role: 'ADMIN',
    profile: {
      firstName: 'Admin',
      lastName: 'User',
      profileImage: null,
    },
    name: 'Admin User',
    avatar: undefined,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    lastLoginAt: '2024-01-15T09:00:00Z',
  },
  {
    id: '3',
    email: 'operations@atisure.com',
    phone: '+251933333333',
    status: 'ACTIVE',
    role: 'OPERATIONS_MANAGER',
    profile: {
      firstName: 'Operations',
      lastName: 'Manager',
      profileImage: null,
    },
    name: 'Operations Manager',
    avatar: undefined,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    lastLoginAt: '2024-01-15T07:45:00Z',
  },
  {
    id: '4',
    email: 'finance@atisure.com',
    phone: '+251944444444',
    status: 'ACTIVE',
    role: 'FINANCE_MANAGER',
    profile: {
      firstName: 'Finance',
      lastName: 'Manager',
      profileImage: null,
    },
    name: 'Finance Manager',
    avatar: undefined,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    lastLoginAt: '2024-01-14T16:20:00Z',
  },
  {
    id: '5',
    email: 'callcenter@atisure.com',
    phone: '+251955555555',
    status: 'ACTIVE',
    role: 'CALL_CENTER_AGENT',
    profile: {
      firstName: 'Call Center',
      lastName: 'Agent',
      profileImage: null,
    },
    name: 'Call Center Agent',
    avatar: undefined,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    lastLoginAt: '2024-01-15T08:00:00Z',
  },
  {
    id: '6',
    email: 'dispatch@atisure.com',
    phone: '+251966666666',
    status: 'ACTIVE',
    role: 'DISPATCH_MANAGER',
    profile: {
      firstName: 'Dispatch',
      lastName: 'Manager',
      profileImage: null,
    },
    name: 'Dispatch Manager',
    avatar: undefined,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    lastLoginAt: '2024-01-15T06:30:00Z',
  },
]

// Mock credentials for login
export const mockCredentials: Record<string, string> = {
  'superadmin@atisure.com': 'password',
  'admin@atisure.com': 'password',
  'operations@atisure.com': 'password',
  'finance@atisure.com': 'password',
  'callcenter@atisure.com': 'password',
  'dispatch@atisure.com': 'password',
}

// Default user preferences
export const defaultUserPreferences: UserPreferences = {
  language: 'en',
  timezone: 'Africa/Addis_Ababa',
  theme: 'light',
  notifications: {
    email: true,
    sms: true,
    push: true,
    orderUpdates: true,
    promotions: false,
    systemAlerts: true,
  },
  display: {
    compactMode: false,
    showAvatars: true,
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
  },
}

// Mock user preferences storage
export const mockUserPreferences: Record<string, UserPreferences> = {
  '1': { ...defaultUserPreferences },
  '2': { ...defaultUserPreferences },
  '3': { ...defaultUserPreferences },
  '4': { ...defaultUserPreferences },
  '5': { ...defaultUserPreferences },
  '6': { ...defaultUserPreferences },
}
