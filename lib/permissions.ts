// Permission constants for the delivery management system
// Structured to match backend RBAC system

export const PERMISSIONS = {
  // Dashboard
  DASHBOARD_VIEW: 'dashboard:view',
  DASHBOARD_ANALYTICS: 'dashboard:analytics',

  // Orders
  ORDERS_VIEW: 'orders:view',
  ORDERS_CREATE: 'orders:create',
  ORDERS_EDIT: 'orders:edit',
  ORDERS_DELETE: 'orders:delete',
  ORDERS_QUEUE: 'orders:queue',
  ORDERS_LIVE: 'orders:live',
  ORDERS_DISPATCH: 'orders:dispatch',
  ORDERS_ASSIGN: 'orders:assign',
  ORDERS_ASSIGNED: 'orders:assigned',
  ORDERS_TODAY: 'orders:today',
  ORDERS_HISTORY: 'orders:history',

  // Pricing & Rules
  PRICING_VIEW: 'pricing:view',
  PRICING_EDIT: 'pricing:edit',
  PRICING_VEHICLES: 'pricing:vehicles',
  PRICING_DISTANCE: 'pricing:distance',
  PRICING_PRIORITY: 'pricing:priority',
  PRICING_AREAS: 'pricing:areas',

  // Dispatch
  DISPATCH_VIEW: 'dispatch:view',
  DISPATCH_TRACK: 'dispatch:track',
  DISPATCH_RIDERS: 'dispatch:riders',
  DISPATCH_ASSIGN: 'dispatch:assign',

  // Riders
  RIDERS_VIEW: 'riders:view',
  RIDERS_CREATE: 'riders:create',
  RIDERS_EDIT: 'riders:edit',
  RIDERS_DELETE: 'riders:delete',
  RIDERS_REGISTER: 'riders:register',
  RIDERS_APPROVE: 'riders:approve',
  RIDERS_SUSPEND: 'riders:suspend',
  RIDERS_PERFORMANCE: 'riders:performance',
  RIDERS_PENDING: 'riders:pending',
  RIDERS_SUSPENDED: 'riders:suspended',
  RIDERS_DOCUMENTS: 'riders:documents',

  // Payments
  PAYMENTS_VIEW: 'payments:view',
  PAYMENTS_PROCESS: 'payments:process',
  PAYMENTS_REFUND: 'payments:refund',
  PAYMENTS_TELEBIRR: 'payments:telebirr',
  PAYMENTS_SETTLEMENTS: 'payments:settlements',
  PAYMENTS_CASH: 'payments:cash',
  PAYMENTS_INVOICES: 'payments:invoices',
  PAYMENTS_ALERTS: 'payments:alerts',

  // Customers
  CUSTOMERS_VIEW: 'customers:view',
  CUSTOMERS_CREATE: 'customers:create',
  CUSTOMERS_EDIT: 'customers:edit',
  CUSTOMERS_DELETE: 'customers:delete',

  // Users & Staff
  USERS_VIEW: 'users:view',
  USERS_CREATE: 'users:create',
  USERS_EDIT: 'users:edit',
  USERS_DELETE: 'users:delete',
  USERS_ROLES: 'users:roles',
  USERS_STAFF: 'users:staff',
  USERS_ACTIVITY: 'users:activity',

  // Reports
  REPORTS_VIEW: 'reports:view',
  REPORTS_ORDERS: 'reports:orders',
  REPORTS_REVENUE: 'reports:revenue',
  REPORTS_RIDERS: 'reports:riders',
  REPORTS_CUSTOMERS: 'reports:customers',
  REPORTS_FINANCIAL: 'reports:financial',
  REPORTS_CUSTOM: 'reports:custom',
  REPORTS_EXPORT: 'reports:export',

  // Tickets
  TICKETS_VIEW: 'tickets:view',
  TICKETS_CREATE: 'tickets:create',
  TICKETS_EDIT: 'tickets:edit',
  TICKETS_CLOSE: 'tickets:close',
  TICKETS_MANAGE: 'tickets:manage',

  // Support
  SUPPORT_VIEW: 'support:view',
  SUPPORT_COMPLAINTS: 'support:complaints',
  SUPPORT_FEEDBACK: 'support:feedback',
  SUPPORT_CUSTOMERS: 'support:customers',
  SUPPORT_CORPORATE: 'support:corporate',

  // Settings
  SETTINGS_VIEW: 'settings:view',
  SETTINGS_GENERAL: 'settings:general',
  SETTINGS_MASTER_DATA: 'settings:master-data',
  SETTINGS_NOTIFICATIONS: 'settings:notifications',
  SETTINGS_INTEGRATIONS: 'settings:integrations',

  // Profile (all users have access)
  PROFILE_VIEW: 'profile:view',
  PROFILE_EDIT: 'profile:edit',
} as const

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS]

// User roles matching backend enum
export type Role =
  | 'SUPER_ADMIN'
  | 'ADMIN'
  | 'OPERATIONS_MANAGER'
  | 'FINANCE_MANAGER'
  | 'CALL_CENTER_AGENT'
  | 'DISPATCH_MANAGER'
  | 'RIDER'
  | 'CUSTOMER'

// Role definitions with their permissions
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  SUPER_ADMIN: Object.values(PERMISSIONS),

  ADMIN: Object.values(PERMISSIONS).filter((p) => p !== PERMISSIONS.USERS_ROLES),

  OPERATIONS_MANAGER: [
    PERMISSIONS.PROFILE_VIEW,
    PERMISSIONS.PROFILE_EDIT,
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.DASHBOARD_ANALYTICS,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.ORDERS_CREATE,
    PERMISSIONS.ORDERS_EDIT,
    PERMISSIONS.ORDERS_QUEUE,
    PERMISSIONS.ORDERS_LIVE,
    PERMISSIONS.ORDERS_DISPATCH,
    PERMISSIONS.ORDERS_ASSIGN,
    PERMISSIONS.ORDERS_ASSIGNED,
    PERMISSIONS.ORDERS_TODAY,
    PERMISSIONS.ORDERS_HISTORY,
    PERMISSIONS.DISPATCH_VIEW,
    PERMISSIONS.DISPATCH_TRACK,
    PERMISSIONS.DISPATCH_RIDERS,
    PERMISSIONS.DISPATCH_ASSIGN,
    PERMISSIONS.RIDERS_VIEW,
    PERMISSIONS.RIDERS_PERFORMANCE,
    PERMISSIONS.RIDERS_PENDING,
    PERMISSIONS.RIDERS_DOCUMENTS,
    PERMISSIONS.REPORTS_VIEW,
    PERMISSIONS.REPORTS_ORDERS,
    PERMISSIONS.REPORTS_RIDERS,
    PERMISSIONS.SETTINGS_VIEW,
  ],

  FINANCE_MANAGER: [
    PERMISSIONS.PROFILE_VIEW,
    PERMISSIONS.PROFILE_EDIT,
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.DASHBOARD_ANALYTICS,
    PERMISSIONS.PAYMENTS_VIEW,
    PERMISSIONS.PAYMENTS_PROCESS,
    PERMISSIONS.PAYMENTS_REFUND,
    PERMISSIONS.PAYMENTS_TELEBIRR,
    PERMISSIONS.PAYMENTS_SETTLEMENTS,
    PERMISSIONS.PAYMENTS_CASH,
    PERMISSIONS.PAYMENTS_INVOICES,
    PERMISSIONS.PAYMENTS_ALERTS,
    PERMISSIONS.REPORTS_VIEW,
    PERMISSIONS.REPORTS_REVENUE,
    PERMISSIONS.REPORTS_FINANCIAL,
    PERMISSIONS.REPORTS_EXPORT,
    PERMISSIONS.SETTINGS_VIEW,
  ],

  CALL_CENTER_AGENT: [
    PERMISSIONS.PROFILE_VIEW,
    PERMISSIONS.PROFILE_EDIT,
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.ORDERS_CREATE,
    PERMISSIONS.ORDERS_EDIT,
    PERMISSIONS.ORDERS_QUEUE,
    PERMISSIONS.ORDERS_TODAY,
    PERMISSIONS.ORDERS_HISTORY,
    PERMISSIONS.DISPATCH_VIEW,
    PERMISSIONS.CUSTOMERS_VIEW,
    PERMISSIONS.CUSTOMERS_CREATE,
    PERMISSIONS.CUSTOMERS_EDIT,
    PERMISSIONS.TICKETS_VIEW,
    PERMISSIONS.TICKETS_CREATE,
    PERMISSIONS.TICKETS_EDIT,
    PERMISSIONS.SUPPORT_VIEW,
    PERMISSIONS.SUPPORT_COMPLAINTS,
    PERMISSIONS.SUPPORT_FEEDBACK,
    PERMISSIONS.SUPPORT_CUSTOMERS,
  ],

  DISPATCH_MANAGER: [
    PERMISSIONS.PROFILE_VIEW,
    PERMISSIONS.PROFILE_EDIT,
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.DISPATCH_VIEW,
    PERMISSIONS.DISPATCH_TRACK,
    PERMISSIONS.DISPATCH_RIDERS,
    PERMISSIONS.DISPATCH_ASSIGN,
    PERMISSIONS.RIDERS_VIEW,
    PERMISSIONS.RIDERS_PERFORMANCE,
    PERMISSIONS.RIDERS_PENDING,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.ORDERS_QUEUE,
    PERMISSIONS.ORDERS_LIVE,
    PERMISSIONS.ORDERS_DISPATCH,
    PERMISSIONS.ORDERS_ASSIGN,
    PERMISSIONS.ORDERS_ASSIGNED,
  ],

  RIDER: [
    PERMISSIONS.PROFILE_VIEW,
    PERMISSIONS.PROFILE_EDIT,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.ORDERS_ASSIGNED,
  ],

  CUSTOMER: [
    PERMISSIONS.PROFILE_VIEW,
    PERMISSIONS.PROFILE_EDIT,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.ORDERS_CREATE,
    PERMISSIONS.ORDERS_HISTORY,
  ],
}

// Role display names
export const ROLE_DISPLAY_NAMES: Record<Role, string> = {
  SUPER_ADMIN: 'Super Administrator',
  ADMIN: 'Administrator',
  OPERATIONS_MANAGER: 'Operations Manager',
  FINANCE_MANAGER: 'Finance Manager',
  CALL_CENTER_AGENT: 'Call Center Agent',
  DISPATCH_MANAGER: 'Dispatch Manager',
  RIDER: 'Rider',
  CUSTOMER: 'Customer',
}

// Utility function to check if a role has a specific permission
export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false
}

// Utility function to get all permissions for a role
export function getPermissionsForRole(role: Role): Permission[] {
  return ROLE_PERMISSIONS[role] ?? []
}

// Check if permission matches a wildcard pattern
export function matchesPermission(userPermissions: Permission[], required: Permission): boolean {
  if (userPermissions.includes(required)) return true

  // Check for wildcard permissions (e.g., 'orders:*' matches 'orders:view')
  const [category] = required.split(':')
  const wildcardPermission = `${category}:*` as Permission
  return userPermissions.includes(wildcardPermission)
}
