import type {
  GeneratedSummaryDto,
  NoteDetailsDto,
  NoteListItemDto,
  NotesListDto,
} from '../api/types'
import type { GeneratedNoteSummary, NoteDetails, NotesListResult, NoteSummary } from './types'
import { formatDateTime } from '@/shared/lib/date'

export function mapNoteSummary(note: NoteListItemDto): NoteSummary {
  return {
    id: note.id,
    title: note.title,
    updatedAtLabel: formatDateTime(note.updatedAt),
  }
}

export function mapNoteDetails(note: NoteDetailsDto): NoteDetails {
  return {
    ...mapNoteSummary(note),
    content: note.content,
  }
}

export function mapNotesList(result: NotesListDto): NotesListResult {
  return {
    items: result.items.map(mapNoteSummary),
    pagination: result.pagination,
  }
}

export function mapGeneratedSummary(summary: GeneratedSummaryDto): GeneratedNoteSummary {
  return {
    id: summary.id,
    noteId: summary.noteId,
    status: summary.status,
    text: summary.text,
    error: summary.error,
  }
}
