'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'
import type { PaginationState } from './types'

interface DataTablePaginationProps {
  pagination: PaginationState
  onPaginationChange: (pagination: PaginationState) => void
  pageSizeOptions?: number[]
  totalItems?: number
  showRowsPerPage?: boolean
  showPageInfo?: boolean
  className?: string
}

export function DataTablePagination({
  pagination,
  onPaginationChange,
  pageSizeOptions = [10, 20, 50, 100],
  totalItems,
  showRowsPerPage = true,
  showPageInfo = true,
  className,
}: DataTablePaginationProps) {
  const { pageIndex, pageSize } = pagination
  const totalPages = totalItems ? Math.ceil(totalItems / pageSize) : pagination.totalPages ?? 0

  const canPreviousPage = pageIndex > 0
  const canNextPage = pageIndex < totalPages - 1

  const startRow = totalItems ? pageIndex * pageSize + 1 : 0
  const endRow = totalItems ? Math.min((pageIndex + 1) * pageSize, totalItems) : 0

  return (
    <div className={cn('flex flex-wrap items-center justify-between gap-4', className)}>
      <div className="flex items-center gap-4">
        {/* Rows per page */}
        {showRowsPerPage && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Rows per page</span>
            <Select
              value={pageSize.toString()}
              onValueChange={(value) =>
                onPaginationChange({
                  ...pagination,
                  pageIndex: 0,
                  pageSize: Number(value),
                })
              }
            >
              <SelectTrigger className="h-8 w-[70px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pageSizeOptions.map((size) => (
                  <SelectItem key={size} value={size.toString()}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Page info */}
        {showPageInfo && totalItems !== undefined && (
          <span className="text-sm text-muted-foreground">
            {startRow}-{endRow} of {totalItems}
          </span>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-transparent"
          onClick={() => onPaginationChange({ ...pagination, pageIndex: 0 })}
          disabled={!canPreviousPage}
          aria-label="First page"
        >
          <ChevronsLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-transparent"
          onClick={() => onPaginationChange({ ...pagination, pageIndex: pageIndex - 1 })}
          disabled={!canPreviousPage}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        {/* Page number indicator */}
        <div className="flex items-center gap-1 px-2">
          <span className="text-sm font-medium">
            Page {pageIndex + 1} of {totalPages || 1}
          </span>
        </div>

        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-transparent"
          onClick={() => onPaginationChange({ ...pagination, pageIndex: pageIndex + 1 })}
          disabled={!canNextPage}
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-transparent"
          onClick={() => onPaginationChange({ ...pagination, pageIndex: totalPages - 1 })}
          disabled={!canNextPage}
          aria-label="Last page"
        >
          <ChevronsRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
