import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios'
import type { ApiError } from '@freight-micro-saas/shared-types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'

class ApiClient {
  private client: AxiosInstance
  private accessToken: string | null = null
  private refreshToken: string | null = null

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: { 'Content-Type': 'application/json' },
      timeout: 30000,
    })

    this.client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
      if (this.accessToken && config.headers) {
        config.headers.Authorization = `Bearer ${this.accessToken}`
      }
      return config
    })

    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }
        if (error.response?.status === 401 && !originalRequest._retry && this.refreshToken) {
          originalRequest._retry = true
          try {
            await this.refreshAccessToken()
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${this.accessToken}`
            }
            return this.client(originalRequest)
          } catch {
            this.clearTokens()
            if (typeof window !== 'undefined') window.location.href = '/auth/login'
            return Promise.reject(this.formatError(error))
          }
        }
        return Promise.reject(this.formatError(error))
      }
    )
  }

  setTokens(accessToken: string, refreshToken: string) {
    this.accessToken = accessToken
    this.refreshToken = refreshToken
    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', accessToken)
      localStorage.setItem('refresh_token', refreshToken)
    }
  }

  loadTokensFromStorage() {
    if (typeof window !== 'undefined') {
      this.accessToken = localStorage.getItem('access_token')
      this.refreshToken = localStorage.getItem('refresh_token')
    }
  }

  clearTokens() {
    this.accessToken = null
    this.refreshToken = null
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
    }
  }

  private async refreshAccessToken(): Promise<void> {
    if (!this.refreshToken) throw new Error('No refresh token')
    const response = await axios.post(`${API_BASE_URL}/auth/refresh`, { refresh_token: this.refreshToken })
    this.setTokens(response.data.access_token, response.data.refresh_token)
  }

  private formatError(error: AxiosError): ApiError {
    if (error.response?.data) {
      const data = error.response.data as any
      return { code: data.code || 'API_ERROR', message: data.detail || data.message || 'An error occurred', details: data.details, validationErrors: data.validation_errors }
    }
    if (error.code === 'ECONNABORTED') return { code: 'TIMEOUT', message: 'Request timed out' }
    if (!error.response) return { code: 'NETWORK_ERROR', message: 'Network error - cannot reach server' }
    return { code: `HTTP_${error.response.status}`, message: error.message }
  }

  async get<T>(url: string, params?: Record<string, any>): Promise<T> {
    const response = await this.client.get<{ data: T }>(url, { params })
    return response.data.data
  }

  async post<T>(url: string, data?: any): Promise<T> {
    const response = await this.client.post<{ data: T }>(url, data)
    return response.data.data
  }

  async put<T>(url: string, data?: any): Promise<T> {
    const response = await this.client.put<{ data: T }>(url, data)
    return response.data.data
  }

  async patch<T>(url: string, data?: any): Promise<T> {
    const response = await this.client.patch<{ data: T }>(url, data)
    return response.data.data
  }

  async delete<T>(url: string): Promise<T> {
    const response = await this.client.delete<{ data: T }>(url)
    return response.data.data
  }

  // Auth
  async register(data: { email: string; password: string; name: string; organizationName: string; organizationType: string }) {
    const response = await this.client.post('/auth/register', data)
    const { user, organization, access_token, refresh_token } = response.data.data
    this.setTokens(access_token, refresh_token)
    return { user, organization, accessToken: access_token, refreshToken: refresh_token }
  }

  async login(email: string, password: string) {
    const response = await this.client.post('/auth/login', { email, password })
    const { user, organization, access_token, refresh_token } = response.data.data
    this.setTokens(access_token, refresh_token)
    return { user, organization, accessToken: access_token, refreshToken: refresh_token }
  }

  async logout() {
    try { await this.client.post('/auth/logout') } finally { this.clearTokens() }
  }

  async getMe() { return this.get('/auth/me') }
}

export const api = new ApiClient()

if (typeof window !== 'undefined') api.loadTokensFromStorage()

export default api