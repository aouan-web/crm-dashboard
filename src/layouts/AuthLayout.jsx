import { Outlet } from 'react-router-dom'
import { HiOutlineSparkles } from 'react-icons/hi2'

export default function AuthLayout() {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
              <HiOutlineSparkles className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">Nexora</span>
          </div>
          <Outlet />
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-900 lg:flex lg:items-center lg:justify-center">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] [background-size:28px_28px]" />
        <div className="relative z-10 max-w-md px-10 text-white">
          <h2 className="text-3xl font-bold leading-tight">Run your business relationships with confidence.</h2>
          <p className="mt-4 text-brand-100">
            Nexora CRM brings your customers, pipeline and team together in one fast, beautiful workspace.
          </p>
          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i + 20}`} className="h-9 w-9 rounded-full border-2 border-brand-700" />
              ))}
            </div>
            <p className="text-sm text-brand-100">Trusted by 4,000+ sales teams</p>
          </div>
        </div>
      </div>
    </div>
  )
}
