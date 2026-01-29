'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Checkbox } from '@/components/ui/checkbox'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react'
import { DataTableToolbar } from './data-table-toolbar'
import { DataTablePagination } from './data-table-pagination'
import { DataTableActions } from './data-table-actions'
import type {
  DataTableColumn,
  DataTableOptions,
  DataTableAction,
  DataTableBulkAction,
  SortState,
  PaginationState,
  RowSelectionState,
  ColumnVisibilityState,
} from './types'

// Utility to get nested value from object
function getNestedValue<T>(obj: T, path: string): unknown {
  return path.split('.').reduce((acc: unknown, part) => {
    if (acc && typeof acc === 'object' && part in acc) {
      return (acc as Record<string, unknown>)[part]
    }
    return undefined
  }, obj)
}

interface DataTableProps<T> {
  data: T[]
  columns: DataTableColumn<T>[]
  options?: DataTableOptions<T>
  actions?: DataTableAction<T>[]
  bulkActions?: DataTableBulkAction<T>[]
  className?: string
}

export function DataTable<T>({
  data,
  columns,
  options = {},
  actions,
  bulkActions,
  className,
}: DataTableProps<T>) {
  const {
    sortable = true,
    filterable = true,
    selectable = false,
    pagination,
    selection,
    exportable = false,
    columnVisibility: showColumnVisibility = true,
    loading = false,
    emptyMessage = 'No results found',
    getRowId,
    striped = false,
    bordered = false,
    hoverable = true,
    compact = false,
    stickyHeader = false,
    onSortChange,
    onPaginationChange,
    onRowSelect,
    onRowClick,
  } = options

  // State
  const [sort, setSort] = React.useState<SortState | null>(null)
  const [globalFilter, setGlobalFilter] = React.useState('')
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})
  const [columnVisibility, setColumnVisibility] = React.useState<ColumnVisibilityState>({})
  const [paginationState, setPaginationState] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: pagination?.pageSize ?? 10,
  })

  // Get row ID
  const getRowIdFn = React.useCallback(
    (row: T, index: number): string => {
      if (getRowId) return getRowId(row)
      if (typeof row === 'object' && row !== null && 'id' in row) {
        return String((row as { id: unknown }).id)
      }
      return String(index)
    },
    [getRowId]
  )

  // Filter data
  const filteredData = React.useMemo(() => {
    if (!globalFilter) return data

    const searchLower = globalFilter.toLowerCase()
    return data.filter((row) => {
      return columns.some((col) => {
        if (!col.filterable) return false
        const value = col.accessorFn
          ? col.accessorFn(row)
          : col.accessorKey
            ? getNestedValue(row, col.accessorKey as string)
            : null
        return value !== null && value !== undefined && String(value).toLowerCase().includes(searchLower)
      })
    })
  }, [data, globalFilter, columns])

  // Sort data
  const sortedData = React.useMemo(() => {
    if (!sort) return filteredData

    const column = columns.find((c) => c.id === sort.column)
    if (!column) return filteredData

    return [...filteredData].sort((a, b) => {
      const aValue = column.accessorFn
        ? column.accessorFn(a)
        : column.accessorKey
          ? getNestedValue(a, column.accessorKey as string)
          : null
      const bValue = column.accessorFn
        ? column.accessorFn(b)
        : column.accessorKey
          ? getNestedValue(b, column.accessorKey as string)
          : null

      if (aValue === bValue) return 0
      if (aValue === null || aValue === undefined) return 1
      if (bValue === null || bValue === undefined) return -1

      const comparison = aValue < bValue ? -1 : 1
      return sort.direction === 'asc' ? comparison : -comparison
    })
  }, [filteredData, sort, columns])

  // Paginate data
  const paginatedData = React.useMemo(() => {
    if (!pagination || pagination.type === 'server') return sortedData

    const start = paginationState.pageIndex * paginationState.pageSize
    const end = start + paginationState.pageSize
    return sortedData.slice(start, end)
  }, [sortedData, pagination, paginationState])

  // Visible columns
  const visibleColumns = React.useMemo(
    () => columns.filter((col) => !col.hidden && columnVisibility[col.id] !== false),
    [columns, columnVisibility]
  )

  // Selected rows
  const selectedRows = React.useMemo(() => {
    return data.filter((row, index) => rowSelection[getRowIdFn(row, index)])
  }, [data, rowSelection, getRowIdFn])

  // Handlers
  const handleSort = (columnId: string) => {
    const newSort: SortState | null =
      sort?.column === columnId
        ? sort.direction === 'asc'
          ? { column: columnId, direction: 'desc' }
          : null
        : { column: columnId, direction: 'asc' }

    setSort(newSort)
    onSortChange?.(newSort)
  }

  const handleSelectAll = (checked: boolean) => {
    const newSelection: RowSelectionState = {}
    if (checked) {
      paginatedData.forEach((row, index) => {
        newSelection[getRowIdFn(row, index)] = true
      })
    }
    setRowSelection(newSelection)
    onRowSelect?.(checked ? paginatedData : [])
  }

  const handleSelectRow = (row: T, index: number, checked: boolean) => {
    const rowId = getRowIdFn(row, index)
    const newSelection = { ...rowSelection }

    if (selection?.mode === 'single') {
      Object.keys(newSelection).forEach((key) => {
        newSelection[key] = false
      })
    }

    newSelection[rowId] = checked
    setRowSelection(newSelection)

    const newSelectedRows = data.filter((r, i) => newSelection[getRowIdFn(r, i)])
    onRowSelect?.(newSelectedRows)
  }

  const handlePaginationChange = (newPagination: PaginationState) => {
    setPaginationState(newPagination)
    onPaginationChange?.(newPagination)
  }

  const handleBulkAction = (actionId: string) => {
    const action = bulkActions?.find((a) => a.id === actionId)
    if (action) {
      action.onClick(selectedRows)
    }
  }

  const handleClearSelection = () => {
    setRowSelection({})
    onRowSelect?.([])
  }

  const isAllSelected =
    paginatedData.length > 0 &&
    paginatedData.every((row, index) => rowSelection[getRowIdFn(row, index)])

  const isSomeSelected =
    paginatedData.some((row, index) => rowSelection[getRowIdFn(row, index)]) && !isAllSelected

  return (
    <div className={cn('space-y-4', className)}>
      {/* Toolbar */}
      {(filterable || showColumnVisibility || exportable || selectedRows.length > 0) && (
        <DataTableToolbar
          columns={columns}
          columnVisibility={columnVisibility}
          onColumnVisibilityChange={setColumnVisibility}
          globalFilter={globalFilter}
          onGlobalFilterChange={setGlobalFilter}
          selectedCount={selectedRows.length}
          bulkActions={bulkActions}
          onBulkAction={handleBulkAction}
          onClearSelection={handleClearSelection}
          showColumnToggle={showColumnVisibility}
          showExport={exportable}
        />
      )}

      {/* Table */}
      <div
        className={cn(
          'rounded-md border',
          stickyHeader && 'max-h-[600px] overflow-auto'
        )}
      >
        <Table>
          <TableHeader className={cn(stickyHeader && 'sticky top-0 z-10 bg-background')}>
            <TableRow>
              {/* Selection checkbox */}
              {selectable && (
                <TableHead className="w-12">
                  {selection?.enableSelectAll !== false && (
                    <Checkbox
                      checked={isAllSelected}
                      indeterminate={isSomeSelected}
                      onCheckedChange={handleSelectAll}
                      aria-label="Select all"
                    />
                  )}
                </TableHead>
              )}

              {/* Column headers */}
              {visibleColumns.map((column) => (
                <TableHead
                  key={column.id}
                  className={cn(
                    column.sortable && sortable && 'cursor-pointer select-none',
                    column.align === 'center' && 'text-center',
                    column.align === 'right' && 'text-right'
                  )}
                  style={{
                    width: column.width,
                    minWidth: column.minWidth,
                    maxWidth: column.maxWidth,
                  }}
                  onClick={() => {
                    if (column.sortable && sortable) {
                      handleSort(column.id)
                    }
                  }}
                >
                  <div className="flex items-center gap-2">
                    {column.header}
                    {column.sortable && sortable && (
                      <span className="text-muted-foreground">
                        {sort?.column === column.id ? (
                          sort.direction === 'asc' ? (
                            <ArrowUp className="h-4 w-4" />
                          ) : (
                            <ArrowDown className="h-4 w-4" />
                          )
                        ) : (
                          <ArrowUpDown className="h-4 w-4 opacity-50" />
                        )}
                      </span>
                    )}
                  </div>
                </TableHead>
              ))}

              {/* Actions column */}
              {actions && actions.length > 0 && (
                <TableHead className="w-12 text-right">Actions</TableHead>
              )}
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              // Loading state
              Array.from({ length: paginationState.pageSize }).map((_, index) => (
                <TableRow key={`loading-${index}`}>
                  {selectable && (
                    <TableCell>
                      <Skeleton className="h-4 w-4" />
                    </TableCell>
                  )}
                  {visibleColumns.map((column) => (
                    <TableCell key={column.id}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                  {actions && (
                    <TableCell>
                      <Skeleton className="h-8 w-8" />
                    </TableCell>
                  )}
                </TableRow>
              ))
            ) : paginatedData.length === 0 ? (
              // Empty state
              <TableRow>
                <TableCell
                  colSpan={visibleColumns.length + (selectable ? 1 : 0) + (actions ? 1 : 0)}
                  className="h-32 text-center text-muted-foreground"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              // Data rows
              paginatedData.map((row, rowIndex) => {
                const rowId = getRowIdFn(row, rowIndex)
                const isSelected = rowSelection[rowId]

                return (
                  <TableRow
                    key={rowId}
                    data-state={isSelected ? 'selected' : undefined}
                    className={cn(
                      hoverable && 'cursor-pointer',
                      striped && rowIndex % 2 === 1 && 'bg-muted/50',
                      isSelected && 'bg-muted'
                    )}
                    onClick={() => onRowClick?.(row)}
                  >
                    {/* Selection checkbox */}
                    {selectable && (
                      <TableCell onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={(checked) =>
                            handleSelectRow(row, rowIndex, checked as boolean)
                          }
                          aria-label={`Select row ${rowIndex + 1}`}
                        />
                      </TableCell>
                    )}

                    {/* Data cells */}
                    {visibleColumns.map((column) => {
                      const value = column.accessorFn
                        ? column.accessorFn(row)
                        : column.accessorKey
                          ? getNestedValue(row, column.accessorKey as string)
                          : null

                      return (
                        <TableCell
                          key={column.id}
                          className={cn(
                            compact && 'py-2',
                            column.align === 'center' && 'text-center',
                            column.align === 'right' && 'text-right'
                          )}
                        >
                          {column.cell ? column.cell({ row, value }) : String(value ?? '')}
                        </TableCell>
                      )
                    })}

                    {/* Actions */}
                    {actions && actions.length > 0 && (
                      <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                        <DataTableActions row={row} actions={actions} />
                      </TableCell>
                    )}
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination && (
        <DataTablePagination
          pagination={paginationState}
          onPaginationChange={handlePaginationChange}
          pageSizeOptions={pagination.pageSizeOptions}
          totalItems={pagination.type === 'client' ? sortedData.length : paginationState.totalItems}
        />
      )}
    </div>
  )
}

// Export all related types and components
export * from './types'
export { DataTableToolbar } from './data-table-toolbar'
export { DataTablePagination } from './data-table-pagination'
export { DataTableActions } from './data-table-actions'
