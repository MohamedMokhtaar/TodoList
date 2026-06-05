import api from '../api/axiosInstance'

export const taskService = {
  getAll: async () => {
    const { data } = await api.get('/tasks')
    return data
  },

  create: async (payload) => {
    const { data } = await api.post('/tasks', payload)
    return data
  },

  update: async (id, payload) => {
    const { data } = await api.put(`/tasks/${id}`, payload)
    return data
  },

  delete: async (id) => {
    const { data } = await api.delete(`/tasks/${id}`)
    return data
  },

  markComplete: async (id) => {
    const { data } = await api.patch(`/tasks/${id}/complete`)
    return data
  },
}
