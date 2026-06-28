import type { ApiEnvelope } from '@/shared/api/types.ts'
import { isRecord } from '@/shared/lib/typing.ts'

export function unwrapApiData<T>(payload: unknown): T {
  if (isRecord(payload) && 'data' in payload)
    return (payload as unknown as ApiEnvelope<T>).data

  return payload as T
}
