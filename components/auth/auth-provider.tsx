'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import type { AuthContextType, User, UserProfile, UserPreferences } from '@/lib/types/auth'
import type { Permission } from '@/lib/permissions'
import { getPermissionsForRole } from '@/lib/permissions'
import { mockUsers, mockCredentials, mockUserPreferences, defaultUserPreferences } from '@/lib/mock-data/users'

const AuthContext = React.createContext<AuthContextType | null>(null)

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter()
  const [user, setUser] = React.useState<User | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)

  // Check for existing session on mount
  React.useEffect(() => {
    const storedUser = localStorage.getItem('auth_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem('auth_user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = React.useCallback(
    async (email: string, password: string) => {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      const normalizedEmail = email.toLowerCase()
      const storedPassword = mockCredentials[normalizedEmail]

      if (!storedPassword || storedPassword !== password) {
        throw new Error('Invalid email or password')
      }

      const foundUser = mockUsers.find((u) => u.email?.toLowerCase() === normalizedEmail)
      if (!foundUser) {
        throw new Error('User not found')
      }

      // Update last login time
      const updatedUser = {
        ...foundUser,
        lastLoginAt: new Date().toISOString(),
      }

      setUser(updatedUser)
      localStorage.setItem('auth_user', JSON.stringify(updatedUser))
      router.push('/dashboard')
    },
    [router]
  )

  const logout = React.useCallback(() => {
    setUser(null)
    localStorage.removeItem('auth_user')
    router.push('/login')
  }, [router])

  const hasPermission = React.useCallback(
    (permission: Permission): boolean => {
      if (!user) return false
      const permissions = getPermissionsForRole(user.role)
      return permissions.includes(permission)
    },
    [user]
  )

  const hasAnyPermission = React.useCallback(
    (permissions: Permission[]): boolean => {
      if (!user) return false
      const userPermissions = getPermissionsForRole(user.role)
      return permissions.some((p) => userPermissions.includes(p))
    },
    [user]
  )

  const hasAllPermissions = React.useCallback(
    (permissions: Permission[]): boolean => {
      if (!user) return false
      const userPermissions = getPermissionsForRole(user.role)
      return permissions.every((p) => userPermissions.includes(p))
    },
    [user]
  )

  const updateProfile = React.useCallback(
    async (profile: Partial<UserProfile>) => {
      if (!user) throw new Error('Not authenticated')

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 300))

      const updatedUser: User = {
        ...user,
        profile: { ...user.profile, ...profile },
        name: profile.firstName && profile.lastName
          ? `${profile.firstName} ${profile.lastName}`
          : user.name,
        avatar: profile.profileImage ?? user.avatar,
        updatedAt: new Date().toISOString(),
      }

      setUser(updatedUser)
      localStorage.setItem('auth_user', JSON.stringify(updatedUser))
    },
    [user]
  )

  const updatePreferences = React.useCallback(
    async (preferences: Partial<UserPreferences>) => {
      if (!user) throw new Error('Not authenticated')

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 300))

      const currentPrefs = mockUserPreferences[user.id] ?? defaultUserPreferences
      const updatedPrefs = {
        ...currentPrefs,
        ...preferences,
        notifications: {
          ...currentPrefs.notifications,
          ...preferences.notifications,
        },
        display: {
          ...currentPrefs.display,
          ...preferences.display,
        },
      }

      mockUserPreferences[user.id] = updatedPrefs
      localStorage.setItem(`user_preferences_${user.id}`, JSON.stringify(updatedPrefs))
    },
    [user]
  )

  const value = React.useMemo<AuthContextType>(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      logout,
      hasPermission,
      hasAnyPermission,
      hasAllPermissions,
      updateProfile,
      updatePreferences,
    }),
    [user, isLoading, login, logout, hasPermission, hasAnyPermission, hasAllPermissions, updateProfile, updatePreferences]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
