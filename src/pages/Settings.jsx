import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { HiOutlineUser, HiOutlineBell, HiOutlineShieldCheck, HiOutlinePaintBrush } from 'react-icons/hi2'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  role: z.string().min(1, 'Role is required')
})

const TABS = [
  { id: 'profile', label: 'Profile', icon: HiOutlineUser },
  { id: 'notifications', label: 'Notifications', icon: HiOutlineBell },
  { id: 'appearance', label: 'Appearance', icon: HiOutlinePaintBrush },
  { id: 'security', label: 'Security', icon: HiOutlineShieldCheck }
]

function Toggle({ checked, onChange, label }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4">
      <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${checked ? 'bg-brand-600' : 'bg-gray-200 dark:bg-gray-700'}`}
      >
        <span
          className={`inline-block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-0.5'}`}
        />
      </button>
    </label>
  )
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile')
  const [saved, setSaved] = useState(false)
  const [notifs, setNotifs] = useState({ email: true, deals: true, tasks: false, weekly: true })
  const { user } = useAuth()
  const { theme, setTheme } = useTheme()

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name || '', email: user?.email || '', role: user?.role || '' }
  })

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 600))
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage your account preferences and configurations.</p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar tabs */}
        <nav className="flex flex-row gap-1 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-[#11151f] p-2 shadow-card h-fit lg:flex-col lg:w-52 lg:shrink-0">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition w-full ${
                activeTab === id
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/60'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className="card flex-1 p-6">
          {activeTab === 'profile' && (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-w-md">
              <h2 className="text-base font-semibold">Profile Settings</h2>
              <div className="flex items-center gap-4">
                <img src={user?.avatar} className="h-16 w-16 rounded-full object-cover" alt={user?.name} />
                <div>
                  <button type="button" className="btn-secondary text-xs px-3 py-1.5">Change avatar</button>
                  <p className="mt-1 text-xs text-gray-400">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>
              <Input label="Full Name" {...register('name')} error={errors.name?.message} />
              <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
              <Input label="Role" {...register('role')} error={errors.role?.message} />
              <div className="flex items-center gap-3 pt-2">
                <Button type="submit" loading={false}>{saved ? '✓ Saved!' : 'Save Changes'}</Button>
                {saved && <span className="text-xs text-emerald-600">Profile updated successfully.</span>}
              </div>
            </form>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-5 max-w-md">
              <h2 className="text-base font-semibold">Notification Preferences</h2>
              <div className="space-y-4 rounded-xl border border-gray-100 dark:border-gray-800 p-4">
                <Toggle label="Email notifications" checked={notifs.email} onChange={(v) => setNotifs((n) => ({ ...n, email: v }))} />
                <Toggle label="New deal alerts" checked={notifs.deals} onChange={(v) => setNotifs((n) => ({ ...n, deals: v }))} />
                <Toggle label="Task reminders" checked={notifs.tasks} onChange={(v) => setNotifs((n) => ({ ...n, tasks: v }))} />
                <Toggle label="Weekly summary report" checked={notifs.weekly} onChange={(v) => setNotifs((n) => ({ ...n, weekly: v }))} />
              </div>
              <Button onClick={() => setSaved(true)}>{saved ? '✓ Saved!' : 'Save Preferences'}</Button>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-5 max-w-md">
              <h2 className="text-base font-semibold">Appearance</h2>
              <div className="grid grid-cols-2 gap-3">
                {['light', 'dark'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`rounded-xl border-2 p-4 text-left transition ${
                      theme === t ? 'border-brand-500' : 'border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <div className={`mb-2 h-16 rounded-lg ${t === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} border border-gray-200 dark:border-gray-700`} />
                    <p className="text-sm font-medium capitalize">{t} Mode</p>
                    {theme === t && <p className="text-xs text-brand-600 dark:text-brand-400">Active</p>}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400">System-level dark mode can also be toggled via the sun/moon icon in the top bar.</p>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-5 max-w-md">
              <h2 className="text-base font-semibold">Security</h2>
              <div className="space-y-4">
                <Input label="Current Password" type="password" placeholder="••••••••" />
                <Input label="New Password" type="password" placeholder="••••••••" />
                <Input label="Confirm New Password" type="password" placeholder="••••••••" />
              </div>
              <Button>Update Password</Button>
              <div className="mt-6 rounded-xl border border-rose-100 dark:border-rose-500/20 bg-rose-50 dark:bg-rose-500/10 p-4">
                <p className="text-sm font-semibold text-rose-700 dark:text-rose-400">Danger Zone</p>
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400/80">Permanently delete your account and all of its data.</p>
                <button className="mt-3 btn text-xs px-3 py-1.5 text-rose-600 border border-rose-200 dark:border-rose-500/30 hover:bg-rose-100 dark:hover:bg-rose-500/20">
                  Delete Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
