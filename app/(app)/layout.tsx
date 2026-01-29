'use client'

import React from "react"

import { AuthProvider } from '@/components/auth/auth-provider'
import { RequirePermission } from '@/components/auth/require-permission'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { TopNav } from '@/components/layout/top-nav'
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <RequirePermission>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <TopNav />
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
              {children}
            </div>
          </SidebarInset>
        </SidebarProvider>
      </RequirePermission>
    </AuthProvider>
  )
}
