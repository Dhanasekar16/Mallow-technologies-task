import axios from 'axios'
const API_KEY = 'reqres_cadf0c6320484d199dadfa1dbe7be61c'
const api = axios.create({
  baseURL: 'https://reqres.in/api',
  headers: {
    'x-api-key': API_KEY,
    'Content-Type': 'application/json'
  }
})
export default api
