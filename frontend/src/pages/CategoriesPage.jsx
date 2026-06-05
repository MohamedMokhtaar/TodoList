import { Edit, Plus, Trash2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { getApiErrorMessage } from '../api/axiosInstance'
import Modal from '../components/Modal'
import { categoryService } from '../services/categoryService'

export default function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [editingCategory, setEditingCategory] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const loadCategories = async () => {
    setLoading(true)

    try {
      const response = await categoryService.getAll()
      setCategories(response.data)
    } catch (error) {
      toast.error(getApiErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    categoryService
      .getAll()
      .then((response) => {
        if (active) {
          setCategories(response.data)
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

  const openAddModal = () => {
    setEditingCategory(null)
    reset({ cat_name: '' })
    setModalOpen(true)
  }

  const startEdit = (category) => {
    setEditingCategory(category)
    reset({ cat_name: category.cat_name })
    setModalOpen(true)
  }

  const closeModal = () => {
    setEditingCategory(null)
    reset({ cat_name: '' })
    setModalOpen(false)
  }

  const onSubmit = async (values) => {
    setSubmitting(true)

    try {
      const response = editingCategory
        ? await categoryService.update(editingCategory.cat_id, values)
        : await categoryService.create(values)

      toast.success(response.message)
      closeModal()
      await loadCategories()
    } catch (error) {
      toast.error(getApiErrorMessage(error))
    } finally {
      setSubmitting(false)
    }
  }

  const deleteCategory = async (category) => {
    if (!window.confirm(`Delete category "${category.cat_name}"?`)) {
      return
    }

    try {
      const response = await categoryService.delete(category.cat_id)
      toast.success(response.message)
      await loadCategories()
    } catch (error) {
      toast.error(getApiErrorMessage(error))
    }
  }

  return (
    <section>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold">Categories</h2>
          <p className="mt-1 text-sm text-gray-500">Organize tasks into focused groups.</p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <Plus size={17} />
          Add Category
        </button>
      </div>

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={editingCategory ? 'Edit Category' : 'Add Category'}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-gray-700">
              Category Name
            </span>
            <input
              {...register('cat_name', { required: 'Category name is required.' })}
              placeholder="Example: Work"
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />
            {errors.cat_name && (
              <span className="mt-1 block text-xs text-red-600">{errors.cat_name.message}</span>
            )}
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
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-70"
            >
              <Plus size={17} />
              {editingCategory ? 'Update Category' : 'Add Category'}
            </button>
          </div>
        </form>
      </Modal>

      <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h3 className="font-semibold">List Categories</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {categories.map((category) => (
            <div
              key={category.cat_id}
              className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
            >
              <p className="font-medium">{category.cat_name}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(category)}
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <Edit size={16} />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => deleteCategory(category)}
                  className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          ))}
          {!loading && categories.length === 0 && (
            <p className="px-5 py-8 text-center text-sm text-gray-500">No categories found.</p>
          )}
        </div>
      </div>
    </section>
  )
}
