import { toast } from 'vue-sonner'
import { clearAuthTokenValue } from '@/features/auth'
import { ApiError, getErrorMessage } from './errors'

export function notifyApiError(error: unknown, fallback: string) {
  if (error instanceof ApiError && error.status === 401) {
    clearAuthTokenValue()
    toast.error('Сессия истекла. Войдите заново.')
    return
  }

  toast.error(getErrorMessage(error, fallback))
}
