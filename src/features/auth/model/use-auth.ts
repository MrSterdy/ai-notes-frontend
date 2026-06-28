import { computed } from 'vue'
import { loginUser, registerUser } from '../api/auth-api.ts'
import { authToken, clearAuthTokenValue, setAuthTokenValue } from './auth-token'

export function useAuth() {
  const isAuthenticated = computed(() => Boolean(authToken.value))

  async function login(email: string, password: string) {
    const token = await loginUser({ email, password })
    setAuthTokenValue(token)
  }

  async function register(email: string, password: string) {
    await registerUser({ email, password })
    const token = await loginUser({ email, password })
    setAuthTokenValue(token)
  }

  function logout() {
    clearAuthTokenValue()
  }

  return {
    isAuthenticated,
    token: authToken,
    login,
    register,
    logout,
  }
}
