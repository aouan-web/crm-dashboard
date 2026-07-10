import { motion } from 'framer-motion'
import {
  HiOutlineArrowTrendingUp,
  HiOutlineUserGroup,
  HiOutlineCurrencyDollar,
  HiOutlineChartPie
} from 'react-icons/hi2'
import ChartPlaceholder from '../components/dashboard/ChartPlaceholder'

const reportCards = [
  { title: 'Total Revenue', value: '$1.24M', change: '+18.2%', icon: HiOutlineCurrencyDollar, color: 'from-brand-500 to-brand-700' },
  { title: 'New Customers', value: '348', change: '+12.4%', icon: HiOutlineUserGroup, color: 'from-emerald-500 to-emerald-700' },
  { title: 'Growth Rate', value: '24.8%', change: '+4.6%', icon: HiOutlineArrowTrendingUp, color: 'from-amber-500 to-amber-600' },
  { title: 'Churn Rate', value: '3.1%', change: '-1.2%', icon: HiOutlineChartPie, color: 'from-rose-500 to-rose-700' }
]

const pipelineStages = [
  { stage: 'Lead', count: 84, value: '$0', pct: 100 },
  { stage: 'Qualified', count: 51, value: '$310K', pct: 61 },
  { stage: 'Proposal', count: 28, value: '$520K', pct: 33 },
  { stage: 'Negotiation', count: 14, value: '$780K', pct: 17 },
  { stage: 'Closed Won', count: 9, value: '$1.24M', pct: 11 }
]

export default function Reports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Business intelligence and performance metrics.</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {reportCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.color} p-5 text-white shadow-soft`}
          >
            <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/10" />
            <card.icon className="h-8 w-8 opacity-80" />
            <p className="mt-3 text-2xl font-bold">{card.value}</p>
            <p className="text-sm opacity-80">{card.title}</p>
            <p className="mt-1 text-xs font-medium opacity-70">{card.change} vs last year</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Revenue chart */}
        <div className="lg:col-span-2">
          <ChartPlaceholder title="Revenue Trend" subtitle="Monthly closed deals value" />
        </div>

        {/* Sales pipeline funnel */}
        <div className="card p-5 sm:p-6">
          <h3 className="mb-5 text-base font-semibold">Sales Pipeline</h3>
          <div className="space-y-3">
            {pipelineStages.map((s) => (
              <div key={s.stage}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium">{s.stage}</span>
                  <span className="text-xs text-gray-400">{s.count} deals · {s.value}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.pct}%` }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second row charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartPlaceholder title="Customer Acquisition" subtitle="New customers per month" />
        <ChartPlaceholder title="Support Tickets" subtitle="Opened vs. resolved tickets" />
      </div>

      {/* Export section */}
      <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="font-semibold">Export Reports</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Download your data as CSV or PDF.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary text-xs px-3 py-2">Export CSV</button>
          <button className="btn-primary text-xs px-3 py-2">Export PDF</button>
        </div>
      </div>
    </div>
  )
}
