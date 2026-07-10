import EmptyState from '../ui/EmptyState'

export default function DataTable({ columns, data, renderRow }) {
  if (!data || data.length === 0) {
    return <EmptyState title="No records found" description="Try adjusting your search or filters." />
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-gray-100 dark:border-gray-800 text-xs uppercase tracking-wide text-gray-400">
            {columns.map((col) => (
              <th key={col} className="px-4 py-3 font-medium sm:px-6">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50 dark:divide-gray-800/60">
          {data.map((row) => renderRow(row))}
        </tbody>
      </table>
    </div>
  )
}
