// API Client for Freight Micro-SaaS
// Auto-generated from shared types, works with FastAPI backend
import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios'
import type {
  Organization,
  User,
  Load,
  Carrier,
  Client,
  Deal,
  Task,
  Activity,
  Vehicle,
  Driver,
  Assignment,
  Invoice,
  Document,
  Route,
  Lead,
  OutreachCampaign,
  EmailTemplate,
  Notification,
  DashboardKpis,
  PaginatedResponse,
  LoadFilter,
  DealFilter,
  AssignmentFilter,
  ApiResponse,
  ApiError,
  MoneyCents,
  Cuid,
  IsoDateTime,
  EquipmentType,
  LoadStatus,
  DealStage,
  TaskStatus,
  TaskPriority,
  ActivityType,
  OrderSource,
  LoadType,
  InvoiceType,
  InvoiceStatus,
  LeadSource,
  LeadStatus,
} from '@freight-micro-saas/shared-types'

// ============================================================================
// Configuration
// ============================================================================

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'

// ============================================================================
// Axios Instance with Interceptors
// ============================================================================

class ApiClient {
  private client: AxiosInstance
  private accessToken: string | null = null
  private refreshToken: string | null = null

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000,
    })

    // Request interceptor - add auth token
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        if (this.accessToken && config.headers) {
          config.headers.Authorization = `Bearer ${this.accessToken}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor - handle token refresh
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
          } catch (refreshError) {
            this.clearTokens()
            if (typeof window !== 'undefined') {
              window.location.href = '/auth/login'
            }
            return Promise.reject(refreshError)
          }
        }

        return Promise.reject(this.formatError(error))
      }
    )
  }

  // Token management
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

    const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
      refresh_token: this.refreshToken,
    })

    this.setTokens(response.data.access_token, response.data.refresh_token)
  }

  private formatError(error: AxiosError): ApiError {
    if (error.response?.data) {
      const data = error.response.data as any
      return {
        code: data.code || 'API_ERROR',
        message: data.detail || data.message || 'An error occurred',
        details: data.details,
        validationErrors: data.validation_errors,
      }
    }

    if (error.code === 'ECONNABORTED') {
      return { code: 'TIMEOUT', message: 'Request timed out' }
    }

    if (!error.response) {
      return { code: 'NETWORK_ERROR', message: 'Network error - cannot reach server' }
    }

    return {
      code: `HTTP_${error.response.status}`,
      message: error.message,
    }
  }

  // Generic request methods
  private async get<T>(url: string, params?: Record<string, any>): Promise<T> {
    const response = await this.client.get<ApiResponse<T>>(url, { params })
    return response.data.data as T
  }

  private async post<T>(url: string, data?: any): Promise<T> {
    const response = await this.client.post<ApiResponse<T>>(url, data)
    return response.data.data as T
  }

  private async put<T>(url: string, data?: any): Promise<T> {
    const response = await this.client.put<ApiResponse<T>>(url, data)
    return response.data.data as T
  }

  private async patch<T>(url: string, data?: any): Promise<T> {
    const response = await this.client.patch<ApiResponse<T>>(url, data)
    return response.data.data as T
  }

  private async delete<T>(url: string): Promise<T> {
    const response = await this.client.delete<ApiResponse<T>>(url)
    return response.data.data as T
  }

  // ============================================================================
  // AUTH
  // ============================================================================

  async register(data: {
    email: string
    password: string
    name: string
    organizationName: string
    organizationType: 'BROKER' | 'CARRIER' | 'SHIPPER'
  }): Promise<{ user: User; organization: Organization; accessToken: string; refreshToken: string }> {
    const response = await this.client.post<ApiResponse<any>>('/auth/register', data)
    const { user, organization, access_token, refresh_token } = response.data.data
    this.setTokens(access_token, refresh_token)
    return { user, organization, accessToken: access_token, refreshToken: refresh_token }
  }

  async login(email: string, password: string): Promise<{ user: User; organization: Organization; accessToken: string; refreshToken: string }> {
    const response = await this.client.post<ApiResponse<any>>('/auth/login', { email, password })
    const { user, organization, access_token, refresh_token } = response.data.data
    this.setTokens(access_token, refresh_token)
    return { user, organization, accessToken: access_token, refreshToken: refresh_token }
  }

  async logout(): Promise<void> {
    try {
      await this.client.post('/auth/logout')
    } finally {
      this.clearTokens()
    }
  }

  async getMe(): Promise<User> {
    return this.get<User>('/auth/me')
  }

  async refreshAccessTokenManual(): Promise<string> {
    await this.refreshAccessToken()
    return this.accessToken!
  }

  // ============================================================================
  // ORGANIZATION
  // ============================================================================

  async getOrganization(): Promise<Organization> {
    return this.get<Organization>('/organization')
  }

  async updateOrganization(data: Partial<Organization>): Promise<Organization> {
    return this.patch<Organization>('/organization', data)
  }

  async getSettings(): Promise<Organization['settings']> {
    return this.get('/organization/settings')
  }

  async updateSettings(settings: Partial<Organization['settings']>): Promise<Organization['settings']> {
    return this.patch('/organization/settings', settings)
  }

  // ============================================================================
  // LOADS / ORDERS
  // ============================================================================

  async getLoads(filter?: LoadFilter): Promise<PaginatedResponse<Load>> {
    const params = filter ? { ...filter, page: filter.page, page_size: filter.pageSize } : {}
    return this.get<PaginatedResponse<Load>>('/loads', params)
  }

  async getLoad(id: Cuid): Promise<Load> {
    return this.get<Load>(`/loads/${id}`)
  }

  async createLoad(data: Partial<Load>): Promise<Load> {
    return this.post<Load>('/loads', data)
  }

  async updateLoad(id: Cuid, data: Partial<Load>): Promise<Load> {
    return this.patch<Load>(`/loads/${id}`, data)
  }

  async deleteLoad(id: Cuid): Promise<void> {
    return this.delete(`/loads/${id}`)
  }

  async assignCarrier(loadId: Cuid, carrierOrgId: Cuid): Promise<Load> {
    return this.post<Load>(`/loads/${loadId}/assign-carrier`, { carrier_org_id: carrierOrgId })
  }

  async confirmRate(loadId: Cuid, data: { carrierOrgId: Cuid; baseRateCents: MoneyCents; accessorials?: any[] }): Promise<Load> {
    return this.post<Load>(`/loads/${loadId}/confirm-rate`, data)
  }

  async updateLoadStatus(loadId: Cuid, status: LoadStatus): Promise<Load> {
    return this.patch<Load>(`/loads/${loadId}/status`, { status })
  }

  // Margin calculator
  async calculateMargin(loadId: Cuid, data: {
    clientRateCents: MoneyCents
    carrierRateCents: MoneyCents
    distanceKm: number
    emptyKm?: number
  }): Promise<{ marginAmountCents: MoneyCents; marginPct: number; breakdown: any }> {
    return this.post(`/loads/${loadId}/margin`, data)
  }

  // AI Carrier Matcher
  async matchCarriers(loadId: Cuid, limit = 5): Promise<Array<{ carrier: Carrier; score: number; reasons: string[] }>> {
    return this.post(`/loads/${loadId}/match-carriers`, { limit })
  }

  // ============================================================================
  // CARRIERS
  // ============================================================================

  async getCarriers(params?: { page?: number; pageSize?: number; isActive?: boolean; search?: string }): Promise<PaginatedResponse<Carrier>> {
    return this.get<PaginatedResponse<Carrier>>('/carriers', params)
  }

  async getCarrier(id: Cuid): Promise<Carrier> {
    return this.get<Carrier>(`/carriers/${id}`)
  }

  async createCarrier(data: Partial<Carrier>): Promise<Carrier> {
    return this.post<Carrier>('/carriers', data)
  }

  async updateCarrier(id: Cuid, data: Partial<Carrier>): Promise<Carrier> {
    return this.patch<Carrier>(`/carriers/${id}`, data)
  }

  async deleteCarrier(id: Cuid): Promise<void> {
    return this.delete(`/carriers/${id}`)
  }

  // Carrier compliance
  async getCarrierCompliance(carrierId: Cuid): Promise<any> {
    return this.get(`/carriers/${carrierId}/compliance`)
  }

  async updateCarrierCompliance(carrierId: Cuid, data: any): Promise<any> {
    return this.put(`/carriers/${carrierId}/compliance`, data)
  }

  async checkCarrierCompliance(carrierId: Cuid, loadId: Cuid): Promise<{ compliant: boolean; flags: any[] }> {
    return this.post(`/carriers/${carrierId}/check-compliance`, { load_id: loadId })
  }

  // ============================================================================
  // CLIENTS (CRM)
  // ============================================================================

  async getClients(params?: { page?: number; pageSize?: number; isActive?: boolean; search?: string }): Promise<PaginatedResponse<Client>> {
    return this.get<PaginatedResponse<Client>>('/clients', params)
  }

  async getClient(id: Cuid): Promise<Client> {
    return this.get<Client>(`/clients/${id}`)
  }

  async createClient(data: Partial<Client>): Promise<Client> {
    return this.post<Client>('/clients', data)
  }

  async updateClient(id: Cuid, data: Partial<Client>): Promise<Client> {
    return this.patch<Client>(`/clients/${id}`, data)
  }

  async deleteClient(id: Cuid): Promise<void> {
    return this.delete(`/clients/${id}`)
  }

  // Contacts
  async getContacts(params?: { page?: number; pageSize?: number; clientId?: Cuid; carrierId?: Cuid }): Promise<PaginatedResponse<any>> {
    return this.get('/contacts', params)
  }

  async createContact(data: any): Promise<any> {
    return this.post('/contacts', data)
  }

  async updateContact(id: Cuid, data: any): Promise<any> {
    return this.patch(`/contacts/${id}`, data)
  }

  async deleteContact(id: Cuid): Promise<void> {
    return this.delete(`/contacts/${id}`)
  }

  // ============================================================================
  // DEALS PIPELINE
  // ============================================================================

  async getDeals(filter?: DealFilter): Promise<PaginatedResponse<Deal>> {
    const params = filter ? { ...filter, page: filter.page, page_size: filter.pageSize } : {}
    return this.get<PaginatedResponse<Deal>>('/deals', params)
  }

  async getDeal(id: Cuid): Promise<Deal> {
    return this.get<Deal>(`/deals/${id}`)
  }

  async createDeal(data: Partial<Deal>): Promise<Deal> {
    return this.post<Deal>('/deals', data)
  }

  async updateDeal(id: Cuid, data: Partial<Deal>): Promise<Deal> {
    return this.patch<Deal>(`/deals/${id}`, data)
  }

  async deleteDeal(id: Cuid): Promise<void> {
    return this.delete(`/deals/${id}`)
  }

  async getDealsKanban(): Promise<Record<DealStage, Deal[]>> {
    return this.get('/deals/kanban')
  }

  async moveDealStage(dealId: Cuid, stage: DealStage): Promise<Deal> {
    return this.patch<Deal>(`/deals/${dealId}/stage`, { stage })
  }

  async convertDealToOrder(dealId: Cuid, orderData: Partial<Load>): Promise<Load> {
    return this.post<Load>(`/deals/${dealId}/convert-to-order`, orderData)
  }

  // ============================================================================
  // TASKS
  // ============================================================================

  async getTasks(filter?: { page?: number; pageSize?: number; status?: TaskStatus[]; assignedToId?: Cuid; dealId?: Cuid; overdue?: boolean }): Promise<PaginatedResponse<Task>> {
    return this.get<PaginatedResponse<Task>>('/tasks', filter)
  }

  async getTask(id: Cuid): Promise<Task> {
    return this.get<Task>(`/tasks/${id}`)
  }

  async createTask(data: Partial<Task>): Promise<Task> {
    return this.post<Task>('/tasks', data)
  }

  async updateTask(id: Cuid, data: Partial<Task>): Promise<Task> {
    return this.patch<Task>(`/tasks/${id}`, data)
  }

  async completeTask(id: Cuid): Promise<Task> {
    return this.patch<Task>(`/tasks/${id}/complete`, {})
  }

  async deleteTask(id: Cuid): Promise<void> {
    return this.delete(`/tasks/${id}`)
  }

  async getMyTasks(params?: { page?: number; pageSize?: number }): Promise<PaginatedResponse<Task>> {
    return this.get('/tasks/my', params)
  }

  async getOverdueTasks(): Promise<Task[]> {
    return this.get('/tasks/overdue')
  }

  // ============================================================================
  // ACTIVITIES
  // ============================================================================

  async getActivities(params?: { page?: number; pageSize?: number; dealId?: Cuid; clientId?: Cuid; orderId?: Cuid }): Promise<PaginatedResponse<Activity>> {
    return this.get<PaginatedResponse<Activity>>('/activities', params)
  }

  async createActivity(data: Partial<Activity>): Promise<Activity> {
    return this.post<Activity>('/activities', data)
  }

  // ============================================================================
  // FLEET & ASSIGNMENTS
  // ============================================================================

  async getVehicles(params?: { page?: number; pageSize?: number; isActive?: boolean; equipmentType?: EquipmentType }): Promise<PaginatedResponse<Vehicle>> {
    return this.get<PaginatedResponse<Vehicle>>('/vehicles', params)
  }

  async createVehicle(data: Partial<Vehicle>): Promise<Vehicle> {
    return this.post<Vehicle>('/vehicles', data)
  }

  async updateVehicle(id: Cuid, data: Partial<Vehicle>): Promise<Vehicle> {
    return this.patch<Vehicle>(`/vehicles/${id}`, data)
  }

  async deleteVehicle(id: Cuid): Promise<void> {
    return this.delete(`/vehicles/${id}`)
  }

  async getDrivers(params?: { page?: number; pageSize?: number; isAvailable?: boolean }): Promise<PaginatedResponse<Driver>> {
    return this.get<PaginatedResponse<Driver>>('/drivers', params)
  }

  async createDriver(data: Partial<Driver>): Promise<Driver> {
    return this.post<Driver>('/drivers', data)
  }

  async updateDriver(id: Cuid, data: Partial<Driver>): Promise<Driver> {
    return this.patch<Driver>(`/drivers/${id}`, data)
  }

  async deleteDriver(id: Cuid): Promise<void> {
    return this.delete(`/drivers/${id}`)
  }

  // Assignments (Calendar)
  async getAssignments(filter?: AssignmentFilter): Promise<PaginatedResponse<Assignment>> {
    const params = filter ? { ...filter, page: filter.page, page_size: filter.pageSize } : {}
    return this.get<PaginatedResponse<Assignment>>('/assignments', params)
  }

  async getAssignmentsCalendar(startDate: string, endDate: string): Promise<{ events: Assignment[]; conflicts: any[] }> {
    return this.get('/assignments/calendar', { start_date: startDate, end_date: endDate })
  }

  async createAssignment(data: Partial<Assignment>): Promise<Assignment> {
    return this.post<Assignment>('/assignments', data)
  }

  async updateAssignment(id: Cuid, data: Partial<Assignment>): Promise<Assignment> {
    return this.patch<Assignment>(`/assignments/${id}`, data)
  }

  async deleteAssignment(id: Cuid): Promise<void> {
    return this.delete(`/assignments/${id}`)
  }

  // ============================================================================
  // FINANCE
  // ============================================================================

  async getInvoices(params?: { page?: number; pageSize?: number; status?: InvoiceStatus[]; clientId?: Cuid; carrierId?: Cuid }): Promise<PaginatedResponse<Invoice>> {
    return this.get<PaginatedResponse<Invoice>>('/invoices', params)
  }

  async getInvoice(id: Cuid): Promise<Invoice> {
    return this.get<Invoice>(`/invoices/${id}`)
  }

  async createInvoice(data: Partial<Invoice>): Promise<Invoice> {
    return this.post<Invoice>('/invoices', data)
  }

  async updateInvoice(id: Cuid, data: Partial<Invoice>): Promise<Invoice> {
    return this.patch<Invoice>(`/invoices/${id}`, data)
  }

  async sendInvoice(id: Cuid): Promise<Invoice> {
    return this.post<Invoice>(`/invoices/${id}/send`, {})
  }

  async generateInvoicePdf(id: Cuid): Promise<Blob> {
    const response = await this.client.get(`/invoices/${id}/pdf`, { responseType: 'blob' })
    return response.data
  }

  // ============================================================================
  // DOCUMENTS
  // ============================================================================

  async getDocuments(params?: { page?: number; pageSize?: number; type?: string; orderId?: Cuid; dealId?: Cuid }): Promise<PaginatedResponse<Document>> {
    return this.get<PaginatedResponse<Document>>('/documents', params)
  }

  async uploadDocument(file: File, metadata: { type: string; orderId?: Cuid; dealId?: Cuid; clientId?: Cuid; carrierId?: Cuid }): Promise<Document> {
    const formData = new FormData()
    formData.append('file', file)
    Object.entries(metadata).forEach(([key, value]) => {
      if (value) formData.append(key, value as string)
    })

    const response = await this.client.post<ApiResponse<Document>>('/documents', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data.data as Document
  }

  async deleteDocument(id: Cuid): Promise<void> {
    return this.delete(`/documents/${id}`)
  }

  // ============================================================================
  // ROUTES (OSRM)
  // ============================================================================

  async calculateRoute(points: Array<{ lat: number; lng: number; address?: string }>): Promise<Route> {
    return this.post<Route>('/routes/calculate', { points })
  }

  async optimizeRoute(routeId: Cuid): Promise<Route> {
    return this.post<Route>(`/routes/${routeId}/optimize`, {})
  }

  async getRoute(id: Cuid): Promise<Route> {
    return this.get<Route>(`/routes/${id}`)
  }

  async saveRoute(data: Partial<Route>): Promise<Route> {
    return this.post<Route>('/routes', data)
  }

  // ============================================================================
  // AI ENDPOINTS
  // ============================================================================

  async parseEmail(emailContent: string): Promise<any> {
    return this.post('/ai/parse-email', { content: emailContent })
  }

  async huntLoads(criteria: any): Promise<any[]> {
    return this.post('/ai/hunt-loads', criteria)
  }

  async negotiateRate(loadId: Cuid, targetRate: MoneyCents): Promise<any> {
    return this.post('/ai/negotiate-rate', { load_id: loadId, target_rate: targetRate })
  }

  async monitorOrders(): Promise<any[]> {
    return this.post('/ai/monitor-orders', {})
  }

  async getFinancialInsights(): Promise<any> {
    return this.get('/ai/financial-insights')
  }

  async getAiUsage(params?: { page?: number; pageSize?: number }): Promise<PaginatedResponse<any>> {
    return this.get('/ai/usage', params)
  }

  // ============================================================================
  // DASHBOARD
  // ============================================================================

  async getDashboardKpis(): Promise<DashboardKpis> {
    return this.get<DashboardKpis>('/dashboard/kpis')
  }

  async getRevenueChart(period: 'week' | 'month' | 'quarter' | 'year'): Promise<any[]> {
    return this.get('/dashboard/revenue-chart', { period })
  }

  async getMarginChart(period: 'week' | 'month' | 'quarter' | 'year'): Promise<any[]> {
    return this.get('/dashboard/margin-chart', { period })
  }

  async getTopClients(limit = 10): Promise<any[]> {
    return this.get('/dashboard/top-clients', { limit })
  }

  async getTopRoutes(limit = 10): Promise<any[]> {
    return this.get('/dashboard/top-routes', { limit })
  }

  async getAlerts(): Promise<any[]> {
    return this.get('/dashboard/alerts')
  }

  // ============================================================================
  // LEAD GEN (Path C)
  // ============================================================================

  async getLeads(params?: { page?: number; pageSize?: number; status?: LeadStatus[]; source?: LeadSource[] }): Promise<PaginatedResponse<Lead>> {
    return this.get<PaginatedResponse<Lead>>('/leads', params)
  }

  async getLead(id: Cuid): Promise<Lead> {
    return this.get<Lead>(`/leads/${id}`)
  }

  async createLead(data: Partial<Lead>): Promise<Lead> {
    return this.post<Lead>('/leads', data)
  }

  async updateLead(id: Cuid, data: Partial<Lead>): Promise<Lead> {
    return this.patch<Lead>(`/leads/${id}`, data)
  }

  async enrichLead(id: Cuid): Promise<Lead> {
    return this.post<Lead>(`/leads/${id}/enrich`, {})
  }

  async convertLeadToDeal(leadId: Cuid, dealData: Partial<Deal>): Promise<Deal> {
    return this.post<Deal>(`/leads/${leadId}/convert-to-deal`, dealData)
  }

  // Outreach campaigns
  async getCampaigns(): Promise<OutreachCampaign[]> {
    return this.get('/campaigns')
  }

  async createCampaign(data: Partial<OutreachCampaign>): Promise<OutreachCampaign> {
    return this.post('/campaigns', data)
  }

  async startCampaign(id: Cuid): Promise<OutreachCampaign> {
    return this.post(`/campaigns/${id}/start`, {})
  }

  async pauseCampaign(id: Cuid): Promise<OutreachCampaign> {
    return this.post(`/campaigns/${id}/pause`, {})
  }

  async getEmailTemplates(): Promise<EmailTemplate[]> {
    return this.get('/email-templates')
  }

  async createEmailTemplate(data: Partial<EmailTemplate>): Promise<EmailTemplate> {
    return this.post('/email-templates', data)
  }

  // ============================================================================
  // NOTIFICATIONS
  // ============================================================================

  async getNotifications(params?: { page?: number; pageSize?: number; unreadOnly?: boolean }): Promise<PaginatedResponse<Notification>> {
    return this.get<PaginatedResponse<Notification>>('/notifications', params)
  }

  async markNotificationRead(id: Cuid): Promise<Notification> {
    return this.patch<Notification>(`/notifications/${id}/read`, {})
  }

  async markAllNotificationsRead(): Promise<void> {
    return this.post('/notifications/read-all', {})
  }

  // ============================================================================
  // INTEGRATIONS
  // ============================================================================

  async getIntegrations(): Promise<any[]> {
    return this.get('/integrations')
  }

  async createIntegration(data: any): Promise<any> {
    return this.post('/integrations', data)
  }

  async testIntegration(id: Cuid): Promise<{ success: boolean; message: string }> {
    return this.post(`/integrations/${id}/test`, {})
  }

  async syncIntegration(id: Cuid): Promise<{ success: boolean; synced: number; errors: string[] }> {
    return this.post(`/integrations/${id}/sync`, {})
  }

  // ============================================================================
  // SUBSCRIPTION & BILLING (Paddle)
  // ============================================================================

  async getSubscription(): Promise<any> {
    return this.get('/subscription')
  }

  async createCheckoutSession(priceId: string): Promise<{ url: string }> {
    return this.post('/subscription/checkout', { price_id: priceId })
  }

  async getBillingPortal(): Promise<{ url: string }> {
    return this.post('/subscription/billing-portal', {})
  }

  // ============================================================================
  // HEALTH CHECK
  // ============================================================================

  async healthCheck(): Promise<{ status: string; version: string; timestamp: string }> {
    const response = await axios.get(`${API_BASE_URL.replace('/api/v1', '')}/health`)
    return response.data
  }
}

// Export singleton instance
export const api = new ApiClient()

// Auto-load tokens on client side
if (typeof window !== 'undefined') {
  api.loadTokensFromStorage()
}

export default api