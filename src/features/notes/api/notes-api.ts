import type { NoteId } from '../model/types'
import type {
  CreateNoteRequest,
  CreateNoteResponseDto,
  ListNotesParams,
  ListNotesResponseDto,
  NoteDetailsResponseDto,
  RequestSummaryResponseDto,
  SummaryResponseDto,
  UpdateNoteRequest,
  UpdateNoteResponseDto,
} from './types'
import { apiClient } from '@/shared/api/client'
import { unwrapApiData } from '@/shared/api/envelope.ts'
import { toApiError } from '@/shared/api/errors'
import {
  mapGeneratedSummary,
  mapNoteDetails,
  mapNotesList,
} from '../model/mappers'

export async function fetchNotes(params: ListNotesParams) {
  const { data, error, response } = await apiClient.GET('/api/notes', {
    params: {
      query: params,
    },
  })

  if (error || !response.ok)
    throw toApiError(error, response.status, 'Не удалось загрузить заметки')

  return mapNotesList(unwrapApiData<ListNotesResponseDto>(data))
}

export async function fetchNote(id: NoteId) {
  const { data, error, response } = await apiClient.GET('/api/notes/{id}', {
    params: {
      path: { id },
    },
  })

  if (error || !response.ok)
    throw toApiError(error, response.status, 'Не удалось загрузить заметку')

  return mapNoteDetails(unwrapApiData<NoteDetailsResponseDto>(data))
}

export async function createNote(values: CreateNoteRequest) {
  const { data, error, response } = await apiClient.POST('/api/notes', {
    body: values,
  })

  if (error || !response.ok)
    throw toApiError(error, response.status, 'Не удалось создать заметку')

  return mapNoteDetails(unwrapApiData<CreateNoteResponseDto>(data))
}

export async function updateNote(id: NoteId, values: UpdateNoteRequest) {
  const { data, error, response } = await apiClient.PATCH('/api/notes/{id}', {
    params: {
      path: { id },
    },
    body: values,
  })

  if (error || !response.ok)
    throw toApiError(error, response.status, 'Не удалось сохранить заметку')

  return mapNoteDetails(unwrapApiData<UpdateNoteResponseDto>(data))
}

export async function deleteNote(id: NoteId) {
  const { error, response } = await apiClient.DELETE('/api/notes/{id}', {
    params: {
      path: { id },
    },
  })

  if (error || !response.ok)
    throw toApiError(error, response.status, 'Не удалось удалить заметку')
}

export async function fetchNoteSummary(id: NoteId) {
  const { data, error, response } = await apiClient.GET('/api/notes/{id}/summary', {
    params: {
      path: { id },
    },
  })

  if (error || !response.ok)
    throw toApiError(error, response.status, 'Не удалось загрузить резюме')

  return mapGeneratedSummary(unwrapApiData<SummaryResponseDto>(data))
}

export async function requestNoteSummary(id: NoteId) {
  const { data, error, response } = await apiClient.POST('/api/notes/{id}/summary', {
    params: {
      path: { id },
    },
  })

  if (error || !response.ok)
    throw toApiError(error, response.status, 'Не удалось запустить резюмирование')

  return mapGeneratedSummary(unwrapApiData<RequestSummaryResponseDto>(data))
}
