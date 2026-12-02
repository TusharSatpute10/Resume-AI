import axios from 'axios'

const api = axios.create({
  baseURL: 'https://resume-ai-backend-jk9c.onrender.com',
  headers: {
    Accept: 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('resumeai_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export default api