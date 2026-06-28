import type { SummaryStatusDto } from '../api/types'

export type NoteId = number

export interface NoteSummary {
  id: NoteId
  title: string
  updatedAtLabel: string
}

export interface NoteDetails extends NoteSummary {
  content: string
}

export type NoteSummaryStatus = SummaryStatusDto

export interface GeneratedNoteSummary {
  id: number
  noteId: NoteId
  status: NoteSummaryStatus
  text: string | null
  error: string | null
}

export interface NoteFormValues {
  title: string
  content: string
}

export interface NotesPagination {
  page: number
  limit: number
  totalItems: number
  totalPages: number
}

export interface NotesListResult {
  items: NoteSummary[]
  pagination: NotesPagination
}
