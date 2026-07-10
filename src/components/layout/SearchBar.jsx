import { HiOutlineMagnifyingGlass } from 'react-icons/hi2'

export default function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="relative hidden sm:block w-full max-w-sm">
      <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
      <input
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="input pl-9"
      />
    </div>
  )
}
