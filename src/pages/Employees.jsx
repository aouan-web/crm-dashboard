import { useMemo, useState } from 'react'
import { HiOutlinePlus, HiOutlineTrash } from 'react-icons/hi2'
import { employees } from '../data/employees'
import DataTable from '../components/table/DataTable'
import Pagination from '../components/table/Pagination'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import SearchBar from '../components/layout/SearchBar'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'
import { usePagination } from '../hooks/usePagination'
import { useDebounce } from '../hooks/useDebounce'
import { formatDate } from '../utils/helpers'

export default function Employees() {
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const debouncedSearch = useDebounce(search, 250)

  const filtered = useMemo(
    () =>
      employees.filter(
        (e) =>
          e.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          e.department.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          e.role.toLowerCase().includes(debouncedSearch.toLowerCase())
      ),
    [debouncedSearch]
  )

  const { page, totalPages, currentItems, goTo, next, prev } = usePagination(filtered, 6)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Employees</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage your team members and their roles.</p>
        </div>
        <Button icon={HiOutlinePlus} onClick={() => setModalOpen(true)}>
          Add Employee
        </Button>
      </div>

      {/* Department summary chips */}
      <div className="flex flex-wrap gap-2">
        {['All', 'Sales', 'Marketing', 'Customer Success', 'Product', 'Operations', 'Management'].map((dept) => (
          <button
            key={dept}
            className="rounded-full border border-gray-200 dark:border-gray-700 px-3.5 py-1.5 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-brand-50 hover:border-brand-200 hover:text-brand-700 dark:hover:bg-brand-500/10 dark:hover:text-brand-400 transition"
          >
            {dept}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="flex items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-800 p-4 sm:p-6">
          <SearchBar value={search} onChange={setSearch} placeholder="Search employees..." />
          <p className="hidden text-xs text-gray-400 sm:block">{filtered.length} team members</p>
        </div>

        <DataTable
          columns={['Employee', 'Role', 'Department', 'Status', 'Joined', '']}
          data={currentItems}
          renderRow={(e) => (
            <tr key={e.id} className="group hover:bg-gray-50 dark:hover:bg-gray-800/30 transition">
              <td className="px-4 py-3.5 sm:px-6">
                <div className="flex items-center gap-3">
                  <img src={e.avatar} className="h-9 w-9 rounded-full object-cover" alt={e.name} />
                  <div>
                    <p className="font-medium">{e.name}</p>
                    <p className="text-xs text-gray-400">{e.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3.5 sm:px-6 text-gray-600 dark:text-gray-300">{e.role}</td>
              <td className="px-4 py-3.5 sm:px-6">
                <span className="rounded-full bg-gray-100 dark:bg-gray-700/40 px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-gray-300">
                  {e.department}
                </span>
              </td>
              <td className="px-4 py-3.5 sm:px-6">
                <Badge>{e.status}</Badge>
              </td>
              <td className="px-4 py-3.5 sm:px-6 text-sm text-gray-500 dark:text-gray-400">{formatDate(e.joined)}</td>
              <td className="px-4 py-3.5 sm:px-6 text-right">
                <button className="rounded-lg p-1.5 text-gray-400 opacity-0 transition hover:bg-rose-50 hover:text-rose-500 group-hover:opacity-100 dark:hover:bg-rose-500/10">
                  <HiOutlineTrash className="h-4 w-4" />
                </button>
              </td>
            </tr>
          )}
        />

        {filtered.length > 0 && <Pagination page={page} totalPages={totalPages} onPrev={prev} onNext={next} onGoTo={goTo} />}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add New Employee">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            setModalOpen(false)
          }}
        >
          <Input label="Full Name" placeholder="Alex Morgan" required />
          <Input label="Email" type="email" placeholder="alex@nexora.io" required />
          <div className="w-full">
            <label className="label">Department</label>
            <select className="input">
              <option>Sales</option>
              <option>Marketing</option>
              <option>Customer Success</option>
              <option>Product</option>
              <option>Operations</option>
              <option>Management</option>
            </select>
          </div>
          <Input label="Role / Title" placeholder="Account Executive" required />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Employee</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
