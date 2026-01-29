'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Rider } from '@/lib/types/api'
import { cn } from '@/lib/utils'

interface RiderStatusProps {
  riders: Rider[]
}

const statusStyles: Record<Rider['status'], { label: string; className: string }> = {
  available: { label: 'Available', className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' },
  busy: { label: 'Busy', className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
  on_break: { label: 'On Break', className: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' },
  offline: { label: 'Offline', className: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400' },
}

export function RiderStatus({ riders }: RiderStatusProps) {
  // Sort riders: available first, then busy, then others
  const sortedRiders = [...riders].sort((a, b) => {
    const order = { available: 0, busy: 1, on_break: 2, offline: 3 }
    return order[a.status] - order[b.status]
  })

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Rider Status</CardTitle>
          <CardDescription>Current status of your delivery riders</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dispatch/riders">
            View All
            <ArrowRight className="ml-1 size-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedRiders.slice(0, 5).map((rider) => {
            const status = statusStyles[rider.status]
            return (
              <div
                key={rider.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="size-9">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm">
                      {rider.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{rider.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {rider.todayDeliveries} deliveries today
                    </p>
                  </div>
                </div>
                <Badge variant="secondary" className={cn('font-medium', status.className)}>
                  {status.label}
                </Badge>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
