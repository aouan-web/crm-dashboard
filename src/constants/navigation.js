import {
  HiOutlineHome,
  HiOutlineUsers,
  HiOutlineUserGroup,
  HiOutlineClipboardDocumentList,
  HiOutlineChartBar,
  HiOutlineCog6Tooth
} from 'react-icons/hi2'

export const NAV_LINKS = [
  { label: 'Dashboard', path: '/', icon: HiOutlineHome },
  { label: 'Customers', path: '/customers', icon: HiOutlineUsers },
  { label: 'Employees', path: '/employees', icon: HiOutlineUserGroup },
  { label: 'Tasks', path: '/tasks', icon: HiOutlineClipboardDocumentList },
  { label: 'Reports', path: '/reports', icon: HiOutlineChartBar },
  { label: 'Settings', path: '/settings', icon: HiOutlineCog6Tooth }
]

export const STATUS_COLORS = {
  Active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  Inactive: 'bg-gray-100 text-gray-600 dark:bg-gray-700/40 dark:text-gray-300',
  Lead: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  'On Leave': 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  Todo: 'bg-gray-100 text-gray-600 dark:bg-gray-700/40 dark:text-gray-300',
  'In Progress': 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400',
  Done: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
}

export const PRIORITY_COLORS = {
  High: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400',
  Medium: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  Low: 'bg-gray-100 text-gray-600 dark:bg-gray-700/40 dark:text-gray-300'
}
