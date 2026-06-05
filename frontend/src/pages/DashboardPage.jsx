import { CheckCircle2, Clock, FolderOpen, ListTodo } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { getApiErrorMessage } from '../api/axiosInstance'
import { categoryService } from '../services/categoryService'
import { taskService } from '../services/taskService'

const statStyles = [
  { label: 'Total Tasks', icon: ListTodo, className: 'bg-white text-gray-950' },
  { label: 'Completed Tasks', icon: CheckCircle2, className: 'bg-emerald-600 text-white' },
  { label: 'Pending Tasks', icon: Clock, className: 'bg-amber-500 text-white' },
  { label: 'Categories Count', icon: FolderOpen, className: 'bg-indigo-600 text-white' },
]

export default function DashboardPage() {
  const [tasks, setTasks] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [tasksResponse, categoriesResponse] = await Promise.all([
          taskService.getAll(),
          categoryService.getAll(),
        ])

        setTasks(tasksResponse.data)
        setCategories(categoriesResponse.data)
      } catch (error) {
        toast.error(getApiErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  const stats = useMemo(
    () => [
      tasks.length,
      tasks.filter((task) => task.iscompleted).length,
      tasks.filter((task) => !task.iscompleted).length,
      categories.length,
    ],
    [categories.length, tasks],
  )

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <p className="mt-1 text-sm text-gray-500">A quick summary of your todo workspace.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statStyles.map((item, index) => {
          const Icon = item.icon

          return (
            <article
              key={item.label}
              className={`rounded-lg border border-gray-200 p-5 shadow-sm ${item.className}`}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium opacity-80">{item.label}</p>
                  <p className="mt-3 text-3xl font-bold">{loading ? '-' : stats[index]}</p>
                </div>
                <span className="rounded-lg bg-white/20 p-3">
                  <Icon size={24} />
                </span>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-6 rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
        <h3 className="font-semibold">Recent Tasks</h3>
        <div className="mt-4 space-y-3">
          {tasks.slice(0, 5).map((task) => (
            <div
              key={task.task_id}
              className="flex flex-col justify-between gap-2 rounded-lg border border-gray-100 bg-gray-50 px-4 py-3 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-medium">{task.title}</p>
                <p className="text-sm text-gray-500">{task.category?.cat_name || 'No category'}</p>
              </div>
              <span
                className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                  task.iscompleted
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {task.iscompleted ? 'Completed' : 'Pending'}
              </span>
            </div>
          ))}

          {!loading && tasks.length === 0 && (
            <p className="rounded-lg bg-gray-50 px-4 py-6 text-center text-sm text-gray-500">
              No tasks yet.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
