import type { AuthCredentials, LoginResponse } from './types'
import { apiClient } from '@/shared/api/client'
import { unwrapApiData } from '@/shared/api/envelope.ts'
import { toApiError } from '@/shared/api/errors'

export async function loginUser(credentials: AuthCredentials) {
  const { data, error, response } = await apiClient.POST('/api/auth/login', {
    body: credentials,
  })

  if (error || !response.ok)
    throw toApiError(error, response.status, 'Не удалось войти')

  const result = unwrapApiData<LoginResponse>(data)
  return result.token
}

export async function registerUser(credentials: AuthCredentials) {
  const { error, response } = await apiClient.POST('/api/auth/register', {
    body: credentials,
  })

  if (error || !response.ok)
    throw toApiError(error, response.status, 'Не удалось зарегистрироваться')
}
