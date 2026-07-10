import { Link } from 'react-router-dom'
import { customers } from '../../data/customers'
import Badge from '../ui/Badge'
import { formatCurrency } from '../../utils/helpers'

export default function RecentCustomers() {
  const recent = customers.slice(0, 5)
  return (
    <div className="card p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-base font-semibold">Recent Customers</h3>
        <Link to="/customers" className="text-xs font-medium text-brand-600 hover:underline">
          View all
        </Link>
      </div>
      <div className="space-y-1">
        {recent.map((c) => (
          <div key={c.id} className="flex items-center justify-between rounded-xl px-2 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition">
            <div className="flex items-center gap-3">
              <img src={c.avatar} alt={c.name} className="h-9 w-9 rounded-full object-cover" />
              <div>
                <p className="text-sm font-medium">{c.name}</p>
                <p className="text-xs text-gray-400">{c.company}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold">{formatCurrency(c.value)}</p>
              <Badge>{c.status}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
