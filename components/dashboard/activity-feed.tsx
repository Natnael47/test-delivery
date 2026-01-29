'use client'

import { Package, Truck, CreditCard, User } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { Activity } from '@/lib/types/api'
import { cn } from '@/lib/utils'

interface ActivityFeedProps {
  activities: Activity[]
}

const activityIcons = {
  order_created: Package,
  order_assigned: Truck,
  order_delivered: Package,
  rider_online: User,
  payment_received: CreditCard,
}

const activityColors = {
  order_created: 'bg-blue-500',
  order_assigned: 'bg-amber-500',
  order_delivered: 'bg-green-500',
  rider_online: 'bg-purple-500',
  payment_received: 'bg-emerald-500',
}

function formatTimeAgo(timestamp: string): string {
  const now = new Date()
  const date = new Date(timestamp)
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
  
  if (diffInMinutes < 1) return 'Just now'
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
  return `${Math.floor(diffInMinutes / 1440)}d ago`
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest updates from your delivery operations</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[320px] px-6">
          <div className="space-y-4 pb-4">
            {activities.map((activity) => {
              const Icon = activityIcons[activity.type]
              const color = activityColors[activity.type]
              
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={cn('mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full', color)}>
                    <Icon className="size-4 text-white" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm leading-tight">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatTimeAgo(activity.timestamp)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
