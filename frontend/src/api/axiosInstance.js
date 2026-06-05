import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('todo_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export const getApiErrorMessage = (error) => {
  const response = error.response?.data

  if (response?.data && typeof response.data === 'object') {
    const firstError = Object.values(response.data).flat()[0]

    if (firstError) {
      return firstError
    }
  }

  return response?.message || error.message || 'Something went wrong.'
}

export default api
