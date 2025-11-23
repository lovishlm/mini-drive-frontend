import axios from 'axios'

const BASE = 'http://localhost:5000/api'

const axiosInstance = axios.create({
  baseURL: BASE,
  timeout: 10000
})

export const setUserHeader = (user) => {
  if (user && user.email)
    axiosInstance.defaults.headers.common['x-user-email'] = user.email
  else
    delete axiosInstance.defaults.headers.common['x-user-email']
}

export default axiosInstance
