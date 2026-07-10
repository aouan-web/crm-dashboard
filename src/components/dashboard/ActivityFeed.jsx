import { activities } from '../../data/activity'

export default function ActivityFeed() {
  return (
    <div className="card p-5 sm:p-6">
      <h3 className="mb-5 text-base font-semibold">Recent Activity</h3>
      <ul className="space-y-5">
        {activities.map((a) => (
          <li key={a.id} className="flex gap-3">
            <img src={a.avatar} alt={a.user} className="h-9 w-9 shrink-0 rounded-full object-cover" />
            <div className="text-sm">
              <p className="text-gray-700 dark:text-gray-300">
                <span className="font-semibold text-gray-900 dark:text-white">{a.user}</span> {a.action}{' '}
                <span className="font-medium text-brand-600 dark:text-brand-400">{a.target}</span>
              </p>
              <p className="mt-0.5 text-xs text-gray-400">{a.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
