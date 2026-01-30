import axios from 'axios'

const BASE_URL = 'https://cinemaguide.skillbox.cc'

const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
})

apiClient.interceptors.request.use(
  (config) => {
    if (config.data instanceof URLSearchParams) {
      config.headers['Content-Type'] = 'application/x-www-form-urlencoded'
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

export default apiClient
