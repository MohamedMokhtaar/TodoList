import { CheckSquare } from 'lucide-react'
import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#eef3f1] px-4 py-10">
      <section className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-600 text-white">
            <CheckSquare size={24} />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Todo List
            </p>
            <h1 className="text-xl font-bold text-gray-950">Management System</h1>
          </div>
        </div>
        <Outlet />
      </section>
    </main>
  )
}
