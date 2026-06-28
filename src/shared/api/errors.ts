import { isRecord } from '@/shared/lib/typing.ts'

export class ApiError extends Error {
  readonly status?: number
  readonly errors?: unknown

  constructor(
    message: string,
    status?: number,
    errors?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

export function getErrorMessage(error: unknown, fallback = 'Что-то пошло не так') {
  if (error instanceof ApiError)
    return error.message

  if (error instanceof Error)
    return error.message

  return fallback
}

export function toApiError(error: unknown, status?: number, fallback = 'Ошибка запроса') {
  if (error instanceof ApiError)
    return error

  if (isRecord(error)) {
    const message = typeof error.message === 'string' ? error.message : fallback
    return new ApiError(message, status, error.errors)
  }

  return new ApiError(fallback, status)
}
