'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from './auth-provider'
import type { Permission } from '@/lib/permissions'
import { Skeleton } from '@/components/ui/skeleton'

interface RequirePermissionProps {
  children: React.ReactNode
  permission?: Permission
  permissions?: Permission[]
  requireAll?: boolean
  fallback?: React.ReactNode
  redirectTo?: string
}

export function RequirePermission({
  children,
  permission,
  permissions,
  requireAll = false,
  fallback,
  redirectTo = '/forbidden',
}: RequirePermissionProps) {
  const router = useRouter()
  const { isAuthenticated, isLoading, hasPermission, hasAnyPermission, hasAllPermissions } = useAuth()

  const hasAccess = React.useMemo(() => {
    if (!isAuthenticated) return false
    
    // Single permission check
    if (permission) {
      return hasPermission(permission)
    }
    
    // Multiple permissions check
    if (permissions && permissions.length > 0) {
      return requireAll ? hasAllPermissions(permissions) : hasAnyPermission(permissions)
    }
    
    // No permissions specified, just check authentication
    return true
  }, [isAuthenticated, permission, permissions, requireAll, hasPermission, hasAnyPermission, hasAllPermissions])

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login')
    } else if (!isLoading && isAuthenticated && !hasAccess) {
      router.push(redirectTo)
    }
  }, [isLoading, isAuthenticated, hasAccess, router, redirectTo])

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 p-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-96" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (!isAuthenticated || !hasAccess) {
    return fallback ?? null
  }

  return <>{children}</>
}
