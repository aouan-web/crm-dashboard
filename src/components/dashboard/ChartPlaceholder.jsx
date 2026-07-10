const bars = [40, 65, 50, 80, 60, 95, 70, 85, 55, 90, 75, 100]
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export default function ChartPlaceholder({ title = 'Revenue Overview', subtitle = 'Monthly recurring revenue' }) {
  return (
    <div className="card p-5 sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
        </div>
        <select className="input w-auto py-1.5 text-xs">
          <option>Last 12 months</option>
          <option>Last 6 months</option>
          <option>Last 30 days</option>
        </select>
      </div>
      <div className="flex h-56 items-end gap-2 sm:gap-3">
        {bars.map((h, i) => (
          <div key={i} className="group flex flex-1 flex-col items-center gap-2">
            <div className="relative w-full">
              <div
                className="w-full rounded-t-lg bg-gradient-to-t from-brand-600 to-brand-400 transition-all duration-300 group-hover:from-brand-700 group-hover:to-brand-500"
                style={{ height: `${h * 1.6}px` }}
              />
            </div>
            <span className="text-[10px] text-gray-400">{months[i]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
