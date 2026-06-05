import api from '../api/axiosInstance'

export const authService = {
  register: async (payload) => {
    const { data } = await api.post('/register', payload)
    return data
  },

  login: async (payload) => {
    const { data } = await api.post('/login', payload)
    return data
  },

  logout: async () => {
    const { data } = await api.post('/logout')
    return data
  },
}
