import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { getApiErrorMessage } from '../api/axiosInstance'
import FormField from '../components/FormField'
import { useAuth } from '../context/useAuth'

export default function RegisterPage() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = async (values) => {
    setLoading(true)

    try {
      const response = await registerUser(values)
      toast.success(response.message)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      toast.error(getApiErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Register</h2>
        <p className="mt-1 text-sm text-gray-500">Create your Todo List account.</p>
      </div>

      <div className="space-y-4">
        <FormField
          label="Name"
          name="name"
          register={(name) => register(name, { required: 'Name is required.' })}
          error={errors.name}
          placeholder="Enter full name"
        />
        <FormField
          label="Phone"
          name="phone"
          register={register}
          error={errors.phone}
          placeholder="Enter phone number"
        />
        <FormField
          label="Username"
          name="username"
          register={(name) => register(name, { required: 'Username is required.' })}
          error={errors.username}
          placeholder="Choose username"
        />
        <FormField
          label="Password"
          name="password"
          type="password"
          register={(name) =>
            register(name, {
              required: 'Password is required.',
              minLength: { value: 6, message: 'Password must be at least 6 characters.' },
            })
          }
          error={errors.password}
          placeholder="Minimum 6 characters"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? 'Creating account...' : 'Register'}
      </button>

      <p className="mt-5 text-center text-sm text-gray-500">
        Already registered?{' '}
        <Link className="font-semibold text-emerald-700 hover:text-emerald-800" to="/login">
          Login
        </Link>
      </p>
    </form>
  )
}
