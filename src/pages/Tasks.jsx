import { useMemo, useState } from 'react'
import { HiOutlinePlus, HiOutlineTrash, HiOutlineCheck } from 'react-icons/hi2'
import { tasks as initialTasks } from '../data/tasks'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'
import { formatDate } from '../utils/helpers'
import { motion, AnimatePresence } from 'framer-motion'

const FILTERS = ['All', 'Todo', 'In Progress', 'Done']

export default function Tasks() {
  const [tasks, setTasks] = useState(initialTasks)
  const [activeFilter, setActiveFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)

  const filtered = useMemo(
    () => (activeFilter === 'All' ? tasks : tasks.filter((t) => t.status === activeFilter)),
    [tasks, activeFilter]
  )

  const markDone = (id) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: 'Done' } : t)))

  const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id))

  const counts = {
    All: tasks.length,
    Todo: tasks.filter((t) => t.status === 'Todo').length,
    'In Progress': tasks.filter((t) => t.status === 'In Progress').length,
    Done: tasks.filter((t) => t.status === 'Done').length
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tasks</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Track team tasks and action items.</p>
        </div>
        <Button icon={HiOutlinePlus} onClick={() => setModalOpen(true)}>
          New Task
        </Button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 rounded-xl bg-gray-100 dark:bg-gray-800/60 p-1 w-fit">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
              activeFilter === f
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-soft'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            {f}
            <span className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] ${activeFilter === f ? 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>
              {counts[f]}
            </span>
          </button>
        ))}
      </div>

      <div className="card divide-y divide-gray-50 dark:divide-gray-800/60">
        <AnimatePresence initial={false}>
          {filtered.length === 0 && (
            <div className="px-6 py-16 text-center text-sm text-gray-400">No tasks in this category.</div>
          )}
          {filtered.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              className="group flex items-start gap-4 px-4 py-4 sm:px-6 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition"
            >
              <button
                onClick={() => markDone(task.id)}
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  task.status === 'Done'
                    ? 'border-emerald-500 bg-emerald-500 text-white'
                    : 'border-gray-300 dark:border-gray-600 hover:border-brand-500'
                }`}
              >
                {task.status === 'Done' && <HiOutlineCheck className="h-3 w-3" />}
              </button>

              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${task.status === 'Done' ? 'line-through text-gray-400' : 'text-gray-800 dark:text-gray-200'}`}>
                  {task.title}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge type="priority">{task.priority}</Badge>
                  <Badge>{task.status}</Badge>
                  <span className="text-xs text-gray-400">Due {formatDate(task.due)}</span>
                  <span className="text-xs text-gray-400">· {task.assignee}</span>
                </div>
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                className="rounded-lg p-1.5 text-gray-300 opacity-0 transition hover:bg-rose-50 hover:text-rose-500 group-hover:opacity-100 dark:hover:bg-rose-500/10"
              >
                <HiOutlineTrash className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Task">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            setModalOpen(false)
          }}
        >
          <Input label="Task Title" placeholder="Follow up with Acme Corp..." required />
          <div className="w-full">
            <label className="label">Priority</label>
            <select className="input">
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
          <Input label="Assignee" placeholder="e.g. Priya Sharma" />
          <Input label="Due Date" type="date" />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Task</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
