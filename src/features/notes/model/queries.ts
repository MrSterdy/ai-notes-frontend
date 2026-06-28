import type { MaybeRefOrGetter } from 'vue'
import type { ListNotesParams } from '../api/types'
import type { GeneratedNoteSummary, NoteFormValues, NoteId, NoteSummaryStatus } from './types'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import { ApiError } from '@/shared/api/errors'
import {
  createNote,
  deleteNote,
  fetchNote,
  fetchNotes,
  fetchNoteSummary,
  requestNoteSummary,
  updateNote,
} from '../api/notes-api.ts'

const SUMMARY_POLLING_INTERVAL_MS = 2000
const SUMMARY_POLLING_TIMEOUT_MS = 120000
const SUMMARY_POLLING_TIMEOUT_ERROR = 'Время ожидания резюмирования истекло'

const summaryPollingStartedAtByNoteId = new Map<NoteId, number>()

function isSummaryPending(status?: NoteSummaryStatus) {
  return status === 'queued' || status === 'processing'
}

function getSummaryPollingStartedAt(noteId: NoteId) {
  const startedAt = summaryPollingStartedAtByNoteId.get(noteId)

  if (startedAt)
    return startedAt

  const nextStartedAt = Date.now()
  summaryPollingStartedAtByNoteId.set(noteId, nextStartedAt)
  return nextStartedAt
}

function resetSummaryPolling(noteId: NoteId) {
  summaryPollingStartedAtByNoteId.delete(noteId)
}

function markSummaryTimedOut(summary: GeneratedNoteSummary): GeneratedNoteSummary {
  return {
    ...summary,
    status: 'failed',
    error: summary.error ?? SUMMARY_POLLING_TIMEOUT_ERROR,
  }
}

export const notesQueryKeys = {
  all: ['notes'] as const,
  lists: () => ['notes', 'list'] as const,
  list: (params: ListNotesParams) => [...notesQueryKeys.lists(), params] as const,
  detail: (id: NoteId) => ['notes', 'detail', id] as const,
  summary: (id: NoteId) => ['notes', 'summary', id] as const,
}

export function useNotesList(params: MaybeRefOrGetter<ListNotesParams>, enabled: MaybeRefOrGetter<boolean> = true) {
  return useQuery({
    queryKey: computed(() => notesQueryKeys.list(toValue(params))),
    queryFn: () => fetchNotes(toValue(params)),
    enabled: computed(() => toValue(enabled)),
  })
}

export function useNote(id: MaybeRefOrGetter<NoteId>, enabled: MaybeRefOrGetter<boolean> = true) {
  return useQuery({
    queryKey: computed(() => notesQueryKeys.detail(toValue(id))),
    queryFn: () => fetchNote(toValue(id)),
    enabled: computed(() => toValue(enabled)),
  })
}

export function useCreateNote() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: NoteFormValues) => createNote(values),
    onSuccess(note) {
      queryClient.setQueryData(notesQueryKeys.detail(note.id), note)
      queryClient.invalidateQueries({ queryKey: notesQueryKeys.lists() })
    },
  })
}

export function useUpdateNote(id: MaybeRefOrGetter<NoteId>) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: Partial<NoteFormValues>) => updateNote(toValue(id), values),
    onSuccess(note) {
      resetSummaryPolling(note.id)
      queryClient.setQueryData(notesQueryKeys.detail(note.id), note)
      queryClient.invalidateQueries({ queryKey: notesQueryKeys.lists() })
      queryClient.invalidateQueries({ queryKey: notesQueryKeys.detail(note.id) })
      queryClient.invalidateQueries({ queryKey: notesQueryKeys.summary(note.id) })
    },
  })
}

export function useDeleteNote() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: NoteId) => deleteNote(id),
    onSuccess(_, noteId) {
      resetSummaryPolling(noteId)
      queryClient.removeQueries({ queryKey: notesQueryKeys.detail(noteId) })
      queryClient.removeQueries({ queryKey: notesQueryKeys.summary(noteId) })
      queryClient.invalidateQueries({ queryKey: notesQueryKeys.lists() })
    },
  })
}

export function useNoteSummary(id: MaybeRefOrGetter<NoteId>, enabled: MaybeRefOrGetter<boolean> = true) {
  const queryClient = useQueryClient()

  return useQuery({
    queryKey: computed(() => notesQueryKeys.summary(toValue(id))),
    queryFn: () => fetchNoteSummary(toValue(id)),
    enabled: computed(() => toValue(enabled)),
    retry(failureCount, error) {
      if (failureCount > 1)
        return false

      return !(error instanceof ApiError && error.status === 404)
    },
    refetchInterval(query) {
      const summary = query.state.data
      const noteId = summary?.noteId ?? toValue(id)

      if (!isSummaryPending(summary?.status)) {
        resetSummaryPolling(noteId)
        return false
      }

      const startedAt = getSummaryPollingStartedAt(noteId)

      if (Date.now() - startedAt >= SUMMARY_POLLING_TIMEOUT_MS) {
        queryClient.setQueryData(notesQueryKeys.summary(noteId), markSummaryTimedOut(summary))
        resetSummaryPolling(noteId)
        return false
      }

      return SUMMARY_POLLING_INTERVAL_MS
    },
  })
}

export function useRequestSummary(id: MaybeRefOrGetter<NoteId>) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => requestNoteSummary(toValue(id)),
    async onSuccess(summary) {
      resetSummaryPolling(summary.noteId)
      queryClient.setQueryData(notesQueryKeys.summary(summary.noteId), summary)
      await queryClient.refetchQueries({
        queryKey: notesQueryKeys.summary(summary.noteId),
        type: 'active',
      })
    },
  })
}
