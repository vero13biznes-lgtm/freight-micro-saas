import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Organization } from '@freight-micro-saas/shared-types'

interface AuthState {
  user: User | null
  organization: Organization | null
  isAuthenticated: boolean
  isLoading: boolean
  setAuth: (user: User, organization: Organization) => void
  setLoading: (loading: boolean) => void
  logout: () => void
  updateUser: (user: Partial<User>) => void
  updateOrganization: (org: Partial<Organization>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      organization: null,
      isAuthenticated: false,
      isLoading: true,

      setAuth: (user, organization) =>
        set({
          user,
          organization,
          isAuthenticated: true,
          isLoading: false,
        }),

      setLoading: (isLoading) => set({ isLoading }),

      logout: () =>
        set({
          user: null,
          organization: null,
          isAuthenticated: false,
          isLoading: false,
        }),

      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),

      updateOrganization: (orgData) =>
        set((state) => ({
          organization: state.organization ? { ...state.organization, ...orgData } : null,
        })),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        organization: state.organization,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)