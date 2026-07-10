import { useEffect, useMemo, useState } from 'react'
import { HiOutlinePlus, HiOutlineEnvelope, HiOutlinePhone, HiOutlineTrash } from 'react-icons/hi2'
import DataTable from '../components/table/DataTable'
import Pagination from '../components/table/Pagination'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import SearchBar from '../components/layout/SearchBar'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'
import { PageLoader } from '../components/ui/Spinner'
import { usePagination } from '../hooks/usePagination'
import { useDebounce } from '../hooks/useDebounce'
import { getCustomers } from '../services/customerService'
import { formatCurrency } from '../utils/helpers'

export default function Customers() {
  const [loading, setLoading] = useState(true)
  const [customers, setCustomers] = useState([])
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const debouncedSearch = useDebounce(search, 250)

  useEffect(() => {
    getCustomers().then((data) => {
      setCustomers(data)
      setLoading(false)
    })
  }, [])

  const filtered = useMemo(
    () =>
      customers.filter(
        (c) =>
          c.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          c.company.toLowerCase().includes(debouncedSearch.toLowerCase())
      ),
    [customers, debouncedSearch]
  )

  const { page, totalPages, currentItems, goTo, next, prev } = usePagination(filtered, 6)

  if (loading) return <PageLoader />

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Customers</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage your customer relationships and accounts.</p>
        </div>
        <Button icon={HiOutlinePlus} onClick={() => setModalOpen(true)}>
          Add Customer
        </Button>
      </div>

      <div className="card">
        <div className="flex items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-800 p-4 sm:p-6">
          <SearchBar value={search} onChange={setSearch} placeholder="Search customers..." />
          <p className="hidden text-xs text-gray-400 sm:block">{filtered.length} results</p>
        </div>

        <DataTable
          columns={['Customer', 'Company', 'Contact', 'Status', 'Value', '']}
          data={currentItems}
          renderRow={(c) => (
            <tr key={c.id} className="group hover:bg-gray-50 dark:hover:bg-gray-800/30 transition">
              <td className="px-4 py-3.5 sm:px-6">
                <div className="flex items-center gap-3">
                  <img src={c.avatar} className="h-9 w-9 rounded-full object-cover" alt={c.name} />
                  <div>
                    <p className="font-medium">{c.name}</p>
                    <p className="text-xs text-gray-400">{c.tags?.join(', ')}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3.5 sm:px-6 text-gray-600 dark:text-gray-300">{c.company}</td>
              <td className="px-4 py-3.5 sm:px-6">
                <div className="flex flex-col gap-1 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1.5">
                    <HiOutlineEnvelope className="h-3.5 w-3.5" /> {c.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <HiOutlinePhone className="h-3.5 w-3.5" /> {c.phone}
                  </span>
                </div>
              </td>
              <td className="px-4 py-3.5 sm:px-6">
                <Badge>{c.status}</Badge>
              </td>
              <td className="px-4 py-3.5 sm:px-6 font-semibold">{formatCurrency(c.value)}</td>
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

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add New Customer">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            setModalOpen(false)
          }}
        >
          <Input label="Full Name" placeholder="Jane Cooper" required />
          <Input label="Company" placeholder="Acme Corp" required />
          <Input label="Email" type="email" placeholder="jane@acme.com" required />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Customer</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
