import { HiOutlineInbox } from 'react-icons/hi2'

export default function EmptyState({ icon: Icon = HiOutlineInbox, title = 'Nothing here yet', description = 'There is no data to display right now.', action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 py-16 px-6 text-center animate-fade-in">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 dark:bg-gray-800/60 text-gray-400">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100">{title}</h3>
      <p className="max-w-sm text-sm text-gray-500 dark:text-gray-400">{description}</p>
      {action}
    </div>
  )
}
