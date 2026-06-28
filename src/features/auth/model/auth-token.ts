import { useLocalStorage } from '@vueuse/core'

const AUTH_TOKEN_KEY = 'ai-notes.authToken'

export const authToken = useLocalStorage<string | null>(AUTH_TOKEN_KEY, null)

export function getAuthTokenValue() {
  return authToken.value
}

export function setAuthTokenValue(token: string) {
  authToken.value = token
}

export function clearAuthTokenValue() {
  authToken.value = null
}
