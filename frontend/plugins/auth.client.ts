export default defineNuxtPlugin(() => {
  const authStore = useAuthStore()
  
  // Restore token from localStorage on client-side
  if (process.client) {
    const storedToken = localStorage.getItem('auth_token')
    if (storedToken) {
      authStore.token = storedToken
    }
  }
})

