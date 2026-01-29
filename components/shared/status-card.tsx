'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowUp, ArrowDown, Minus } from 'lucide-react'

// Color variants for the status card
const colorVariants = {
  primary: {
    icon: 'bg-primary/10 text-primary',
    trend: {
      positive: 'text-emerald-600',
      negative: 'text-red-600',
      neutral: 'text-muted-foreground',
    },
  },
  success: {
    icon: 'bg-emerald-500/10 text-emerald-600',
    trend: {
      positive: 'text-emerald-600',
      negative: 'text-red-600',
      neutral: 'text-muted-foreground',
    },
  },
  warning: {
    icon: 'bg-amber-500/10 text-amber-600',
    trend: {
      positive: 'text-emerald-600',
      negative: 'text-red-600',
      neutral: 'text-muted-foreground',
    },
  },
  danger: {
    icon: 'bg-red-500/10 text-red-600',
    trend: {
      positive: 'text-emerald-600',
      negative: 'text-red-600',
      neutral: 'text-muted-foreground',
    },
  },
  info: {
    icon: 'bg-sky-500/10 text-sky-600',
    trend: {
      positive: 'text-emerald-600',
      negative: 'text-red-600',
      neutral: 'text-muted-foreground',
    },
  },
}

export interface StatusCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: React.ReactNode
  trend?: {
    value: number
    label: string
    positive?: boolean
  }
  color?: keyof typeof colorVariants
  layout?: 'horizontal' | 'vertical' | 'compact'
  loading?: boolean
  className?: string
  onClick?: () => void
}

export function StatusCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = 'primary',
  layout = 'vertical',
  loading = false,
  className,
  onClick,
}: StatusCardProps) {
  const colors = colorVariants[color]

  // Determine trend direction
  const trendDirection = trend
    ? trend.positive !== undefined
      ? trend.positive
        ? 'positive'
        : 'negative'
      : trend.value > 0
        ? 'positive'
        : trend.value < 0
          ? 'negative'
          : 'neutral'
    : null

  const TrendIcon =
    trendDirection === 'positive' ? ArrowUp : trendDirection === 'negative' ? ArrowDown : Minus

  if (loading) {
    return (
      <Card className={cn('overflow-hidden', className)}>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-3">
            <div className="h-4 w-24 rounded bg-muted" />
            <div className="h-8 w-16 rounded bg-muted" />
            <div className="h-3 w-32 rounded bg-muted" />
          </div>
        </CardContent>
      </Card>
    )
  }

  // Horizontal layout
  if (layout === 'horizontal') {
    return (
      <Card
        className={cn(
          'overflow-hidden transition-shadow hover:shadow-md',
          onClick && 'cursor-pointer',
          className
        )}
        onClick={onClick}
      >
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            {icon && (
              <div className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-lg', colors.icon)}>
                {icon}
              </div>
            )}
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold tracking-tight">{value}</p>
                {trend && (
                  <span
                    className={cn(
                      'flex items-center text-xs font-medium',
                      colors.trend[trendDirection ?? 'neutral']
                    )}
                  >
                    <TrendIcon className="mr-0.5 h-3 w-3" />
                    {Math.abs(trend.value)}%
                  </span>
                )}
              </div>
              {(subtitle ?? trend?.label) && (
                <p className="text-xs text-muted-foreground">{subtitle ?? trend?.label}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Compact layout
  if (layout === 'compact') {
    return (
      <Card
        className={cn(
          'overflow-hidden transition-shadow hover:shadow-md',
          onClick && 'cursor-pointer',
          className
        )}
        onClick={onClick}
      >
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {icon && (
                <div className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-md', colors.icon)}>
                  {React.isValidElement(icon)
                    ? React.cloneElement(icon as React.ReactElement<{ className?: string }>, {
                        className: 'h-4 w-4',
                      })
                    : icon}
                </div>
              )}
              <span className="text-sm font-medium text-muted-foreground">{title}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold">{value}</span>
              {trend && (
                <span
                  className={cn(
                    'flex items-center text-xs font-medium',
                    colors.trend[trendDirection ?? 'neutral']
                  )}
                >
                  <TrendIcon className="h-3 w-3" />
                </span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Default vertical layout
  return (
    <Card
      className={cn(
        'overflow-hidden transition-shadow hover:shadow-md',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold tracking-tight">{value}</p>
            {trend && (
              <div className="flex items-center gap-1.5">
                <span
                  className={cn(
                    'flex items-center text-sm font-medium',
                    colors.trend[trendDirection ?? 'neutral']
                  )}
                >
                  <TrendIcon className="mr-0.5 h-4 w-4" />
                  {Math.abs(trend.value)}%
                </span>
                <span className="text-sm text-muted-foreground">{trend.label}</span>
              </div>
            )}
            {subtitle && !trend && <p className="text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          {icon && (
            <div className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-lg', colors.icon)}>
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// Grid wrapper for multiple status cards
export interface StatusCardGridProps {
  children: React.ReactNode
  columns?: 2 | 3 | 4 | 5 | 6
  className?: string
}

export function StatusCardGrid({ children, columns = 4, className }: StatusCardGridProps) {
  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
    6: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
  }

  return <div className={cn('grid gap-4', gridCols[columns], className)}>{children}</div>
}
