import {
  LayoutDashboard,
  Package,
  Truck,
  Users,
  CreditCard,
  UserCog,
  BarChart3,
  Settings,
  Bike,
  Tag,
  Ticket,
  HeadphonesIcon,
  Car,
  MapPinned,
  Clock,
  FileCheck,
  Banknote,
  Receipt,
  AlertTriangle,
  Activity,
  FileText,
  PieChart,
  Bell,
  Plug,
  Database,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PERMISSIONS, type Permission } from '@/lib/permissions'

export interface NavItem {
  title: string
  url: string
  icon: LucideIcon
  permission: Permission
  items?: NavSubItem[]
}

export interface NavSubItem {
  title: string
  url: string
  permission: Permission
}

export const navConfig: NavItem[] = [
  {
    title: 'Dashboard',
    url: '/dashboard',
    icon: LayoutDashboard,
    permission: PERMISSIONS.DASHBOARD_VIEW,
  },
  {
    title: 'Orders',
    url: '/orders',
    icon: Package,
    permission: PERMISSIONS.ORDERS_VIEW,
    items: [
      { title: 'All Orders', url: '/orders', permission: PERMISSIONS.ORDERS_VIEW },
      { title: 'Create Order', url: '/orders/create', permission: PERMISSIONS.ORDERS_CREATE },
      { title: 'Order Queue', url: '/orders/queue', permission: PERMISSIONS.ORDERS_QUEUE },
      { title: 'Live Orders', url: '/orders/live', permission: PERMISSIONS.ORDERS_LIVE },
      { title: 'Dispatch Board', url: '/orders/dispatch', permission: PERMISSIONS.ORDERS_DISPATCH },
      { title: 'Assigned Orders', url: '/orders/assigned', permission: PERMISSIONS.ORDERS_ASSIGNED },
      { title: "Today's Orders", url: '/orders/today', permission: PERMISSIONS.ORDERS_TODAY },
      { title: 'Order History', url: '/orders/history', permission: PERMISSIONS.ORDERS_HISTORY },
    ],
  },
  {
    title: 'Pricing & Rules',
    url: '/pricing',
    icon: Tag,
    permission: PERMISSIONS.PRICING_VIEW,
    items: [
      { title: 'Pricing Rules', url: '/pricing', permission: PERMISSIONS.PRICING_VIEW },
      { title: 'Vehicle Types', url: '/pricing/vehicle-types', permission: PERMISSIONS.PRICING_VEHICLES },
      { title: 'Distance Pricing', url: '/pricing/distance', permission: PERMISSIONS.PRICING_DISTANCE },
      { title: 'Priority Pricing', url: '/pricing/priority', permission: PERMISSIONS.PRICING_PRIORITY },
      { title: 'Service Areas', url: '/pricing/service-areas', permission: PERMISSIONS.PRICING_AREAS },
    ],
  },
  {
    title: 'Dispatch',
    url: '/dispatch/tracking',
    icon: Truck,
    permission: PERMISSIONS.DISPATCH_VIEW,
    items: [
      { title: 'Live Tracking', url: '/dispatch/tracking', permission: PERMISSIONS.DISPATCH_TRACK },
      { title: 'Rider Status', url: '/dispatch/riders', permission: PERMISSIONS.DISPATCH_RIDERS },
      { title: 'Assign Orders', url: '/dispatch/assign', permission: PERMISSIONS.DISPATCH_ASSIGN },
    ],
  },
  {
    title: 'Riders',
    url: '/riders',
    icon: Bike,
    permission: PERMISSIONS.RIDERS_VIEW,
    items: [
      { title: 'All Riders', url: '/riders', permission: PERMISSIONS.RIDERS_VIEW },
      { title: 'Register Rider', url: '/riders/register', permission: PERMISSIONS.RIDERS_REGISTER },
      { title: 'Pending Approval', url: '/riders/pending', permission: PERMISSIONS.RIDERS_PENDING },
      { title: 'Suspended Riders', url: '/riders/suspended', permission: PERMISSIONS.RIDERS_SUSPENDED },
      { title: 'Documents', url: '/riders/documents', permission: PERMISSIONS.RIDERS_DOCUMENTS },
      { title: 'Performance', url: '/riders/performance', permission: PERMISSIONS.RIDERS_PERFORMANCE },
    ],
  },
  {
    title: 'Payments',
    url: '/payments',
    icon: CreditCard,
    permission: PERMISSIONS.PAYMENTS_VIEW,
    items: [
      { title: 'Overview', url: '/payments', permission: PERMISSIONS.PAYMENTS_VIEW },
      { title: 'Telebirr', url: '/payments/telebirr', permission: PERMISSIONS.PAYMENTS_TELEBIRR },
      { title: 'Cash Reconciliation', url: '/payments/cash', permission: PERMISSIONS.PAYMENTS_CASH },
      { title: 'Corporate Invoices', url: '/payments/invoices', permission: PERMISSIONS.PAYMENTS_INVOICES },
      { title: 'Settlements', url: '/payments/settlements', permission: PERMISSIONS.PAYMENTS_SETTLEMENTS },
      { title: 'Discrepancy Alerts', url: '/payments/alerts', permission: PERMISSIONS.PAYMENTS_ALERTS },
    ],
  },
  {
    title: 'Tickets',
    url: '/tickets',
    icon: Ticket,
    permission: PERMISSIONS.TICKETS_VIEW,
    items: [
      { title: 'All Tickets', url: '/tickets', permission: PERMISSIONS.TICKETS_VIEW },
      { title: 'Open Tickets', url: '/tickets/open', permission: PERMISSIONS.TICKETS_VIEW },
      { title: 'In Progress', url: '/tickets/in-progress', permission: PERMISSIONS.TICKETS_VIEW },
      { title: 'Resolved', url: '/tickets/resolved', permission: PERMISSIONS.TICKETS_VIEW },
      { title: 'Closed', url: '/tickets/closed', permission: PERMISSIONS.TICKETS_VIEW },
      { title: 'My Tickets', url: '/tickets/my-tickets', permission: PERMISSIONS.TICKETS_VIEW },
      { title: 'Create Ticket', url: '/tickets/create', permission: PERMISSIONS.TICKETS_CREATE },
    ],
  },
  {
    title: 'Support',
    url: '/support/complaints',
    icon: HeadphonesIcon,
    permission: PERMISSIONS.SUPPORT_VIEW,
    items: [
      { title: 'Complaints', url: '/support/complaints', permission: PERMISSIONS.SUPPORT_COMPLAINTS },
      { title: 'Feedback', url: '/support/feedback', permission: PERMISSIONS.SUPPORT_FEEDBACK },
      { title: 'Customers', url: '/support/customers', permission: PERMISSIONS.SUPPORT_CUSTOMERS },
      { title: 'Corporate Clients', url: '/support/corporate', permission: PERMISSIONS.SUPPORT_CORPORATE },
    ],
  },
  {
    title: 'Users',
    url: '/users',
    icon: UserCog,
    permission: PERMISSIONS.USERS_VIEW,
    items: [
      { title: 'All Users', url: '/users', permission: PERMISSIONS.USERS_VIEW },
      { title: 'Create User', url: '/users/create', permission: PERMISSIONS.USERS_CREATE },
      { title: 'Staff Management', url: '/users/staff', permission: PERMISSIONS.USERS_STAFF },
      { title: 'Roles & Permissions', url: '/users/roles', permission: PERMISSIONS.USERS_ROLES },
      { title: 'Activity Logs', url: '/users/activity-logs', permission: PERMISSIONS.USERS_ACTIVITY },
    ],
  },
  {
    title: 'Reports',
    url: '/reports/orders',
    icon: BarChart3,
    permission: PERMISSIONS.REPORTS_VIEW,
    items: [
      { title: 'Order Reports', url: '/reports/orders', permission: PERMISSIONS.REPORTS_ORDERS },
      { title: 'Revenue Reports', url: '/reports/revenue', permission: PERMISSIONS.REPORTS_REVENUE },
      { title: 'Rider Reports', url: '/reports/riders', permission: PERMISSIONS.REPORTS_RIDERS },
      { title: 'Customer Reports', url: '/reports/customers', permission: PERMISSIONS.REPORTS_CUSTOMERS },
      { title: 'Financial Reports', url: '/reports/financial', permission: PERMISSIONS.REPORTS_FINANCIAL },
      { title: 'Custom Reports', url: '/reports/custom', permission: PERMISSIONS.REPORTS_CUSTOM },
    ],
  },
  {
    title: 'Settings',
    url: '/settings',
    icon: Settings,
    permission: PERMISSIONS.SETTINGS_VIEW,
    items: [
      { title: 'General', url: '/settings', permission: PERMISSIONS.SETTINGS_VIEW },
      { title: 'Master Data', url: '/settings/master-data', permission: PERMISSIONS.SETTINGS_MASTER_DATA },
      { title: 'Notifications', url: '/settings/notifications', permission: PERMISSIONS.SETTINGS_NOTIFICATIONS },
      { title: 'Integrations', url: '/settings/integrations', permission: PERMISSIONS.SETTINGS_INTEGRATIONS },
    ],
  },
]

// Icon mapping for dynamic usage
export const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Package,
  Truck,
  Users,
  CreditCard,
  UserCog,
  BarChart3,
  Settings,
  Bike,
  Tag,
  Ticket,
  HeadphonesIcon,
  Car,
  MapPinned,
  Clock,
  FileCheck,
  Banknote,
  Receipt,
  AlertTriangle,
  Activity,
  FileText,
  PieChart,
  Bell,
  Plug,
  Database,
}
