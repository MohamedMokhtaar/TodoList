import { Check, Edit, Plus, Trash2, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { getApiErrorMessage } from '../api/axiosInstance'
import Modal from '../components/Modal'
import { categoryService } from '../services/categoryService'
import { taskService } from '../services/taskService'

const defaultValues = {
  title: '',
  description: '',
  due_date: '',
  priority: 'medium',
  cat_id: '',
}

export default function TasksPage() {
  const [tasks, setTasks] = useState([])
  const [categories, setCategories] = useState([])
  const [filterCategory, setFilterCategory] = useState('')
  const [editingTask, setEditingTask] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues })

  const loadData = async () => {
    setLoading(true)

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

  useEffect(() => {
    let active = true

    Promise.all([taskService.getAll(), categoryService.getAll()])
      .then(([tasksResponse, categoriesResponse]) => {
        if (active) {
          setTasks(tasksResponse.data)
          setCategories(categoriesResponse.data)
        }
      })
      .catch((error) => {
        if (active) {
          toast.error(getApiErrorMessage(error))
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const filteredTasks = useMemo(() => {
    if (!filterCategory) {
      return tasks
    }

    return tasks.filter((task) => String(task.cat_id) === filterCategory)
  }, [filterCategory, tasks])

  const openAddModal = () => {
    setEditingTask(null)
    reset(defaultValues)
    setModalOpen(true)
  }

  const startEdit = (task) => {
    setEditingTask(task)
    reset({
      title: task.title,
      description: task.description || '',
      due_date: task.due_date || '',
      priority: task.priority || 'medium',
      cat_id: String(task.cat_id),
    })
    setModalOpen(true)
  }

  const closeModal = () => {
    setEditingTask(null)
    reset(defaultValues)
    setModalOpen(false)
  }

  const onSubmit = async (values) => {
    setSubmitting(true)

    const payload = {
      ...values,
      cat_id: Number(values.cat_id),
    }

    try {
      const response = editingTask
        ? await taskService.update(editingTask.task_id, payload)
        : await taskService.create(payload)

      toast.success(response.message)
      closeModal()
      await loadData()
    } catch (error) {
      toast.error(getApiErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  const deleteTask = async (task) => {
    if (!window.confirm(`Delete task "${task.title}"?`)) {
      return
    }

    try {
      const response = await taskService.delete(task.task_id)
      toast.success(response.message)
      await loadData()
    } catch (error) {
      toast.error(getApiErrorMessage(error))
    }
  }

  const markComplete = async (task) => {
    try {
      const response = await taskService.markComplete(task.task_id)
      toast.success(response.message)
      await loadData()
    } catch (error) {
      toast.error(getApiErrorMessage(error))
    }
  }

  return (
    <section>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-2xl font-bold">Tasks</h2>
          <p className="mt-1 text-sm text-gray-500">
            Create, update, complete, and filter your todos.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto md:items-end">
          <label className="w-full md:w-64">
            <span className="mb-1.5 block text-sm font-medium text-gray-700">
              Filter By Category
            </span>
            <select
              value={filterCategory}
              onChange={(event) => setFilterCategory(event.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category.cat_id} value={category.cat_id}>
                  {category.cat_name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={openAddModal}
            disabled={categories.length === 0}
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Plus size={17} />
            Add Task
          </button>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={editingTask ? 'Edit Task' : 'Add Task'}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 md:grid-cols-2">
            <label>
              <span className="mb-1.5 block text-sm font-medium text-gray-700">Title</span>
              <input
                {...register('title', { required: 'Title is required.' })}
                placeholder="Task title"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              />
              {errors.title && (
                <span className="mt-1 block text-xs text-red-600">{errors.title.message}</span>
              )}
            </label>

            <label>
              <span className="mb-1.5 block text-sm font-medium text-gray-700">Category</span>
              <select
                {...register('cat_id', { required: 'Category is required.' })}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category.cat_id} value={category.cat_id}>
                    {category.cat_name}
                  </option>
                ))}
              </select>
              {errors.cat_id && (
                <span className="mt-1 block text-xs text-red-600">{errors.cat_id.message}</span>
              )}
            </label>

            <label>
              <span className="mb-1.5 block text-sm font-medium text-gray-700">Due Date</span>
              <input
                {...register('due_date')}
                type="date"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              />
            </label>

            <label>
              <span className="mb-1.5 block text-sm font-medium text-gray-700">Priority</span>
              <select
                {...register('priority')}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm capitalize outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
          </div>

          <label className="mt-4 block">
            <span className="mb-1.5 block text-sm font-medium text-gray-700">Description</span>
            <textarea
              {...register('description')}
              rows="3"
              placeholder="Task details"
              className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />
          </label>

          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={closeModal}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              <X size={17} />
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || categories.length === 0}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Plus size={17} />
              {editingTask ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </Modal>

      {categories.length === 0 && !loading && (
        <p className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Add a category before creating tasks.
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {filteredTasks.map((task) => (
          <article
            key={task.task_id}
            className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate text-lg font-semibold">{task.title}</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {task.category?.cat_name || 'No category'}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                  task.priority === 'high'
                    ? 'bg-red-100 text-red-700'
                    : task.priority === 'low'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-amber-100 text-amber-700'
                }`}
              >
                {task.priority}
              </span>
            </div>

            <p className="mt-4 min-h-12 text-sm leading-6 text-gray-600">
              {task.description || 'No description provided.'}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Due Date
                </p>
                <p className="text-sm font-medium">{task.due_date || 'Not set'}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  task.iscompleted
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {task.iscompleted ? 'Completed' : 'Pending'}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {!task.iscompleted && (
                <button
                  type="button"
                  onClick={() => markComplete(task)}
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-50"
                >
                  <Check size={16} />
                  Complete
                </button>
              )}
              <button
                type="button"
                onClick={() => startEdit(task)}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <Edit size={16} />
                Edit
              </button>
              <button
                type="button"
                onClick={() => deleteTask(task)}
                className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      {!loading && filteredTasks.length === 0 && (
        <p className="rounded-lg border border-gray-200 bg-white px-4 py-10 text-center text-sm text-gray-500 shadow-sm">
          No tasks found.
        </p>
      )}
    </section>
  )
}
