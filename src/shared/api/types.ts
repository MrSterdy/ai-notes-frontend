import type { operations } from './generated/schema'

export interface ApiEnvelope<T> {
  success: boolean
  message?: string
  data: T
  errors?: unknown
}

export type ApiResponseData<Payload, Fallback = Payload> = unknown extends Payload
  ? Fallback
  : Payload extends ApiEnvelope<infer Value>
    ? Value
    : Payload

export type OperationJsonRequestBody<OperationName extends keyof operations>
  = operations[OperationName] extends { requestBody: { content: { 'application/json': infer Payload } } }
    ? Payload
    : never

export type OperationJsonResponse<
  OperationName extends keyof operations,
  StatusCode extends keyof operations[OperationName]['responses'],
> = operations[OperationName]['responses'][StatusCode] extends { content: { 'application/json': infer Payload } }
  ? Payload
  : never

export type OperationQueryParams<OperationName extends keyof operations>
  = operations[OperationName]['parameters'] extends { query?: infer Query }
    ? NonNullable<Query>
    : never
