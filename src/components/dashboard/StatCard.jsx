import { motion } from 'framer-motion'
import { HiOutlineArrowTrendingUp, HiOutlineArrowTrendingDown } from 'react-icons/hi2'

export default function StatCard({ title, value, change, trend = 'up', icon: Icon, delay = 0 }) {
  const isUp = trend === 'up'
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className="card p-5 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight">{value}</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className={`mt-3 inline-flex items-center gap-1 text-xs font-medium ${isUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
        {isUp ? <HiOutlineArrowTrendingUp className="h-3.5 w-3.5" /> : <HiOutlineArrowTrendingDown className="h-3.5 w-3.5" />}
        {change} vs last month
      </div>
    </motion.div>
  )
}
