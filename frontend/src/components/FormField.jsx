export default function FormField({
  error,
  label,
  name,
  register,
  type = 'text',
  ...props
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-gray-700">{label}</span>
      <input
        {...register(name)}
        {...props}
        type={type}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
      />
      {error && <span className="mt-1 block text-xs text-red-600">{error.message}</span>}
    </label>
  )
}
