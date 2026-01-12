import { defineStore } from 'pinia'

interface LoginCredentials {
  email: string
  password: string
}

interface LoginResponse {
  token: string
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null)
  const isAuthenticated = computed(() => !!token.value)

  const login = async (credentials: LoginCredentials): Promise<void> => {
    const { apiCall } = useApi()
    
    try {
      const response = await apiCall<LoginResponse>('/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      })

      token.value = response.token
      
      // Persist token to localStorage
      if (process.client) {
        localStorage.setItem('auth_token', response.token)
      }
    } catch (error) {
      if (error instanceof Error) {
        throw error
      }
      throw new Error('Login failed')
    }
  }

  const logout = (): void => {
    token.value = null
    
    // Remove token from localStorage
    if (process.client) {
      localStorage.removeItem('auth_token')
    }
  }

  return {
    token,
    isAuthenticated,
    login,
    logout,
  }
})

