import { HiOutlineBars3, HiOutlineMoon, HiOutlineSun } from 'react-icons/hi2'
import SearchBar from './SearchBar'
import NotificationsDropdown from './NotificationsDropdown'
import ProfileDropdown from './ProfileDropdown'
import { useTheme } from '../../context/ThemeContext'

export default function Navbar({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-[#0b0f17]/80 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="rounded-xl p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 lg:hidden">
          <HiOutlineBars3 className="h-5 w-5" />
        </button>
        <SearchBar placeholder="Search customers, tasks, reports..." />
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="rounded-xl p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? <HiOutlineSun className="h-5 w-5" /> : <HiOutlineMoon className="h-5 w-5" />}
        </button>
        <NotificationsDropdown />
        <div className="mx-1 hidden h-6 w-px bg-gray-200 dark:bg-gray-700 sm:block" />
        <ProfileDropdown />
      </div>
    </header>
  )
}
