import type { ReactNode } from 'react'

// Column definition
export interface DataTableColumn<T> {
  id: string
  header: string | ReactNode
  accessorKey?: keyof T | string
  accessorFn?: (row: T) => unknown
  cell?: (props: { row: T; value: unknown }) => ReactNode
  sortable?: boolean
  filterable?: boolean
  filterType?: 'text' | 'select' | 'date' | 'number' | 'range' | 'multi-select'
  filterOptions?: Array<{ label: string; value: string | number }>
  hidden?: boolean
  width?: number | string
  minWidth?: number
  maxWidth?: number
  align?: 'left' | 'center' | 'right'
  sticky?: 'left' | 'right'
  enableResizing?: boolean
}

// Sort state
export interface SortState {
  column: string
  direction: 'asc' | 'desc'
}

// Filter state
export interface FilterState {
  column: string
  operator: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'gt' | 'lt' | 'gte' | 'lte' | 'between' | 'in'
  value: unknown
}

// Pagination state
export interface PaginationState {
  pageIndex: number
  pageSize: number
  totalItems?: number
  totalPages?: number
}

// Row selection state
export type RowSelectionState = Record<string, boolean>

// Column visibility state
export type ColumnVisibilityState = Record<string, boolean>

// Column order state
export type ColumnOrderState = string[]

// Table options
export interface DataTableOptions<T> {
  // Features
  sortable?: boolean
  filterable?: boolean
  selectable?: boolean
  expandable?: boolean
  draggableRows?: boolean
  draggableColumns?: boolean
  resizableColumns?: boolean

  // Pagination
  pagination?: {
    type: 'client' | 'server'
    pageSize?: number
    pageSizeOptions?: number[]
  }

  // Selection
  selection?: {
    mode: 'single' | 'multiple'
    enableSelectAll?: boolean
  }

  // Export
  exportable?: boolean
  exportFormats?: Array<'csv' | 'excel' | 'pdf'>

  // Column features
  columnVisibility?: boolean
  columnOrdering?: boolean

  // Row features
  rowActions?: boolean
  expandedRowRender?: (row: T) => ReactNode

  // Callbacks
  onSortChange?: (sort: SortState | null) => void
  onFilterChange?: (filters: FilterState[]) => void
  onPaginationChange?: (pagination: PaginationState) => void
  onRowSelect?: (selectedRows: T[]) => void
  onRowClick?: (row: T) => void
  onRowDoubleClick?: (row: T) => void
  onRowReorder?: (fromIndex: number, toIndex: number) => void
  onColumnReorder?: (fromIndex: number, toIndex: number) => void
  onColumnVisibilityChange?: (visibility: ColumnVisibilityState) => void

  // Loading & Empty states
  loading?: boolean
  emptyMessage?: string | ReactNode
  loadingMessage?: string | ReactNode

  // Row key
  getRowId?: (row: T) => string

  // Styling
  striped?: boolean
  bordered?: boolean
  hoverable?: boolean
  compact?: boolean
  stickyHeader?: boolean
}

// Action definition for row actions
export interface DataTableAction<T> {
  id: string
  label: string
  icon?: ReactNode
  onClick: (row: T) => void
  disabled?: boolean | ((row: T) => boolean)
  hidden?: boolean | ((row: T) => boolean)
  variant?: 'default' | 'destructive'
}

// Bulk action definition
export interface DataTableBulkAction<T> {
  id: string
  label: string
  icon?: ReactNode
  onClick: (rows: T[]) => void
  disabled?: boolean
  variant?: 'default' | 'destructive'
}
