import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineBell } from 'react-icons/hi2'
import { notifications as initialNotifications } from '../../data/activity'

export default function NotificationsDropdown() {
  const [open, setOpen] = useState(false)
  const [items] = useState(initialNotifications)
  const ref = useRef(null)
  const unreadCount = items.filter((n) => n.unread).length

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative rounded-xl p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
      >
        <HiOutlineBell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-semibold text-white">
            {unreadCount}
          </span>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="card absolute right-0 mt-2 w-80 overflow-hidden p-0 z-50"
          >
            <div className="border-b border-gray-100 dark:border-gray-800 px-4 py-3">
              <p className="text-sm font-semibold">Notifications</p>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {items.map((n) => (
                <div key={n.id} className="flex gap-3 border-b border-gray-50 dark:border-gray-800/60 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.unread ? 'bg-brand-600' : 'bg-transparent'}`} />
                  <div>
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{n.message}</p>
                    <p className="mt-1 text-[11px] text-gray-400">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full px-4 py-2.5 text-center text-xs font-medium text-brand-600 hover:bg-gray-50 dark:hover:bg-gray-800/40">
              View all notifications
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
