import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineHome } from 'react-icons/hi2'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-surface-dark px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-5"
      >
        <div className="text-[6rem] font-extrabold leading-none tracking-tighter text-gray-100 dark:text-gray-800 select-none">
          404
        </div>
        <div className="-mt-8">
          <h1 className="text-2xl font-bold">Page not found</h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
        </div>
        <Link
          to="/"
          className="btn-primary inline-flex mx-auto"
        >
          <HiOutlineHome className="h-4 w-4" />
          Go to Dashboard
        </Link>
      </motion.div>
    </div>
  )
}
