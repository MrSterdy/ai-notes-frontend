import type {
  ApiResponseData,
  OperationJsonRequestBody,
  OperationJsonResponse,
  OperationQueryParams,
} from '@/shared/api/types'

export type ListNotesParams = Partial<OperationQueryParams<'listNotes'>>
export type CreateNoteRequest = OperationJsonRequestBody<'createNote'>
export type UpdateNoteRequest = OperationJsonRequestBody<'updateNote'>

export interface NoteListItemDto {
  id: number
  title: string
  createdAt: string
  updatedAt: string
}

export interface NoteDetailsDto extends NoteListItemDto {
  content: string
}

export interface NotesPaginationDto {
  page: number
  limit: number
  totalItems: number
  totalPages: number
}

export interface NotesListDto {
  items: NoteListItemDto[]
  pagination: NotesPaginationDto
}

export type SummaryStatusDto = 'queued' | 'processing' | 'completed' | 'failed'

export interface GeneratedSummaryDto {
  id: number
  noteId: number
  status: SummaryStatusDto
  text: string | null
  error: string | null
  model?: string | null
  promptVersion?: string | null
  inputTokens?: number | null
  outputTokens?: number | null
  processingStartedAt?: string | null
  generatedAt?: string | null
  createdAt?: string
  updatedAt?: string
}

export type ListNotesResponseDto = ApiResponseData<OperationJsonResponse<'listNotes', 200>, NotesListDto>
export type CreateNoteResponseDto = ApiResponseData<OperationJsonResponse<'createNote', 201>, NoteDetailsDto>
export type NoteDetailsResponseDto = ApiResponseData<OperationJsonResponse<'showNote', 200>, NoteDetailsDto>
export type SummaryResponseDto = ApiResponseData<OperationJsonResponse<'showNoteSummary', 200>, GeneratedSummaryDto>
export type RequestSummaryResponseDto = ApiResponseData<OperationJsonResponse<'requestNoteSummary', 202>, GeneratedSummaryDto>
export type UpdateNoteResponseDto = ApiResponseData<OperationJsonResponse<'updateNote', 200>, NoteDetailsDto>
