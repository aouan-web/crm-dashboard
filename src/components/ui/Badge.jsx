import { STATUS_COLORS, PRIORITY_COLORS } from '../../constants/navigation'

export default function Badge({ children, type = 'status' }) {
  const map = type === 'priority' ? PRIORITY_COLORS : STATUS_COLORS
  const cls = map[children] || 'bg-gray-100 text-gray-600 dark:bg-gray-700/40 dark:text-gray-300'
  return <span className={`badge ${cls}`}>{children}</span>
}
