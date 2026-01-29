'use client'

import React from "react"

import { AuthProvider } from '@/components/auth/auth-provider'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </AuthProvider>
  )
}
