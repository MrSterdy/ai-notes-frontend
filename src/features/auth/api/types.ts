import type {
  OperationJsonRequestBody,
  OperationJsonResponse,
} from '@/shared/api/types'

export type AuthCredentials = OperationJsonRequestBody<'loginUser'>
export type LoginResponse = OperationJsonResponse<'loginUser', 200>
