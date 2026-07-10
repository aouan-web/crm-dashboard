import { HiOutlineUsers, HiOutlineCurrencyDollar, HiOutlineClipboardDocumentCheck, HiOutlineChartBarSquare } from 'react-icons/hi2'
import StatCard from '../components/dashboard/StatCard'
import ChartPlaceholder from '../components/dashboard/ChartPlaceholder'
import ActivityFeed from '../components/dashboard/ActivityFeed'
import RecentCustomers from '../components/dashboard/RecentCustomers'
import { useAuth } from '../context/AuthContext'

const stats = [
  { title: 'Total Customers', value: '2,348', change: '+12.4%', trend: 'up', icon: HiOutlineUsers },
  { title: 'Monthly Revenue', value: '$84,250', change: '+8.1%', trend: 'up', icon: HiOutlineCurrencyDollar },
  { title: 'Tasks Completed', value: '146', change: '-3.2%', trend: 'down', icon: HiOutlineClipboardDocumentCheck },
  { title: 'Conversion Rate', value: '24.8%', change: '+4.6%', trend: 'up', icon: HiOutlineChartBarSquare }
]

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Welcome back, {user?.name?.split(' ')[0] || 'there'} 👋</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Here's what's happening with your business today.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <StatCard key={s.title} {...s} delay={i * 0.05} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartPlaceholder />
        </div>
        <ActivityFeed />
      </div>

      <RecentCustomers />
    </div>
  )
}
