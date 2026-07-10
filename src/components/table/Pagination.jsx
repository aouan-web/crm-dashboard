import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2'

export default function Pagination({ page, totalPages, onPrev, onNext, onGoTo }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 5)

  return (
    <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-800 px-4 py-3.5 sm:px-6">
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Page <span className="font-medium text-gray-700 dark:text-gray-300">{page}</span> of {totalPages}
      </p>
      <div className="flex items-center gap-1">
        <button onClick={onPrev} disabled={page === 1} className="btn-ghost h-8 w-8 p-0 disabled:opacity-30">
          <HiChevronLeft className="h-4 w-4" />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onGoTo(p)}
            className={`h-8 w-8 rounded-lg text-xs font-medium transition ${
              p === page ? 'bg-brand-600 text-white' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
            }`}
          >
            {p}
          </button>
        ))}
        <button onClick={onNext} disabled={page === totalPages} className="btn-ghost h-8 w-8 p-0 disabled:opacity-30">
          <HiChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
