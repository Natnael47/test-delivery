'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu'
import { Search, SlidersHorizontal, Download, Columns3, X } from 'lucide-react'
import type { DataTableColumn, ColumnVisibilityState, DataTableBulkAction } from './types'

interface DataTableToolbarProps<T> {
  columns: DataTableColumn<T>[]
  columnVisibility: ColumnVisibilityState
  onColumnVisibilityChange: (visibility: ColumnVisibilityState) => void
  globalFilter: string
  onGlobalFilterChange: (value: string) => void
  selectedCount: number
  bulkActions?: DataTableBulkAction<T>[]
  onBulkAction?: (actionId: string) => void
  onClearSelection?: () => void
  showColumnToggle?: boolean
  showExport?: boolean
  onExport?: (format: 'csv' | 'excel' | 'pdf') => void
  className?: string
}

export function DataTableToolbar<T>({
  columns,
  columnVisibility,
  onColumnVisibilityChange,
  globalFilter,
  onGlobalFilterChange,
  selectedCount,
  bulkActions,
  onBulkAction,
  onClearSelection,
  showColumnToggle = true,
  showExport = false,
  onExport,
  className,
}: DataTableToolbarProps<T>) {
  const visibleColumns = columns.filter((col) => !col.hidden)

  return (
    <div className={cn('flex flex-wrap items-center justify-between gap-4', className)}>
      <div className="flex flex-1 flex-wrap items-center gap-2">
        {/* Global search */}
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={globalFilter}
            onChange={(e) => onGlobalFilterChange(e.target.value)}
            className="pl-9"
          />
          {globalFilter && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 p-0"
              onClick={() => onGlobalFilterChange('')}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Selection info and bulk actions */}
        {selectedCount > 0 && (
          <div className="flex items-center gap-2 rounded-md bg-muted px-3 py-1.5">
            <span className="text-sm font-medium">{selectedCount} selected</span>
            {bulkActions?.map((action) => (
              <Button
                key={action.id}
                variant={action.variant === 'destructive' ? 'destructive' : 'ghost'}
                size="sm"
                onClick={() => onBulkAction?.(action.id)}
                disabled={action.disabled}
              >
                {action.icon}
                {action.label}
              </Button>
            ))}
            <Button variant="ghost" size="sm" onClick={onClearSelection}>
              Clear
            </Button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        {/* Column visibility toggle */}
        {showColumnToggle && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Columns3 className="h-4 w-4" />
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {visibleColumns.map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  checked={columnVisibility[column.id] !== false}
                  onCheckedChange={(checked) =>
                    onColumnVisibilityChange({
                      ...columnVisibility,
                      [column.id]: checked,
                    })
                  }
                >
                  {typeof column.header === 'string' ? column.header : column.id}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {/* Export dropdown */}
        {showExport && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Download className="h-4 w-4" />
                Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuCheckboxItem onClick={() => onExport?.('csv')}>
                Export as CSV
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem onClick={() => onExport?.('excel')}>
                Export as Excel
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem onClick={() => onExport?.('pdf')}>
                Export as PDF
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {/* Filter button (placeholder for advanced filters) */}
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </Button>
      </div>
    </div>
  )
}
