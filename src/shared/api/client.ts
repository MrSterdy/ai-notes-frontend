import type { paths } from './generated/schema'
import createClient from 'openapi-fetch'
import { getAuthTokenValue } from '@/features/auth/model/auth-token'

export const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000'

export const apiClient = createClient<paths>({
  baseUrl: apiBaseUrl,
})

apiClient.use({
  onRequest({ request }) {
    const token = getAuthTokenValue()

    if (token)
      request.headers.set('Authorization', `Bearer ${token}`)

    request.headers.set('Accept', 'application/json')

    return request
  },
})
