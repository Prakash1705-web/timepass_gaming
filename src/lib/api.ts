import axios from 'axios'
// Production API client. Tokens live in memory only (never localStorage); refresh uses an httpOnly cookie.
let accessToken: string | null = null
export const setAccessToken = (t: string | null) => { accessToken = t }
export const api = axios.create({ baseURL: '/api/v1', withCredentials: true })
api.interceptors.request.use(c => { if (accessToken) c.headers.Authorization = `Bearer ${accessToken}`; return c })
