'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { MoreHorizontal } from 'lucide-react'
import type { DataTableAction } from './types'

interface DataTableActionsProps<T> {
  row: T
  actions: DataTableAction<T>[]
}

export function DataTableActions<T>({ row, actions }: DataTableActionsProps<T>) {
  const visibleActions = actions.filter((action) => {
    if (typeof action.hidden === 'function') {
      return !action.hidden(row)
    }
    return !action.hidden
  })

  if (visibleActions.length === 0) return null

  // If only one or two actions, show as buttons
  if (visibleActions.length <= 2) {
    return (
      <div className="flex items-center gap-1">
        {visibleActions.map((action) => {
          const isDisabled =
            typeof action.disabled === 'function' ? action.disabled(row) : action.disabled

          return (
            <Button
              key={action.id}
              variant={action.variant === 'destructive' ? 'destructive' : 'ghost'}
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                action.onClick(row)
              }}
              disabled={isDisabled}
              className="h-8 px-2"
            >
              {action.icon}
              <span className="ml-1">{action.label}</span>
            </Button>
          )
        })}
      </div>
    )
  }

  // Otherwise, show as dropdown menu
  const destructiveActions = visibleActions.filter((a) => a.variant === 'destructive')
  const normalActions = visibleActions.filter((a) => a.variant !== 'destructive')

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0"
          onClick={(e) => e.stopPropagation()}
        >
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {normalActions.map((action) => {
          const isDisabled =
            typeof action.disabled === 'function' ? action.disabled(row) : action.disabled

          return (
            <DropdownMenuItem
              key={action.id}
              onClick={(e) => {
                e.stopPropagation()
                action.onClick(row)
              }}
              disabled={isDisabled}
            >
              {action.icon && <span className="mr-2">{action.icon}</span>}
              {action.label}
            </DropdownMenuItem>
          )
        })}

        {destructiveActions.length > 0 && normalActions.length > 0 && <DropdownMenuSeparator />}

        {destructiveActions.map((action) => {
          const isDisabled =
            typeof action.disabled === 'function' ? action.disabled(row) : action.disabled

          return (
            <DropdownMenuItem
              key={action.id}
              onClick={(e) => {
                e.stopPropagation()
                action.onClick(row)
              }}
              disabled={isDisabled}
              className="text-destructive focus:text-destructive"
            >
              {action.icon && <span className="mr-2">{action.icon}</span>}
              {action.label}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
