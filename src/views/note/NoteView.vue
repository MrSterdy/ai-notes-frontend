<script setup lang="ts">
import type { NoteFormValues } from '@/features/notes'
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { toast } from 'vue-sonner'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuth } from '@/features/auth'
import {
  useDeleteNote,
  useNote,
  useNoteSummary,
  useRequestSummary,
  useUpdateNote,
} from '@/features/notes'
import NoteViewPanel from '@/features/notes/ui/NoteViewPanel.vue'
import { routePaths } from '@/router/routes'
import { ApiError } from '@/shared/api/errors'
import { notifyApiError } from '@/shared/api/notify'
import AppLayout from '@/shared/ui/AppLayout.vue'

const route = useRoute()
const router = useRouter()
const auth = useAuth()

const noteId = computed(() => Number(route.params.id))
const canFetch = computed(() => auth.isAuthenticated.value && Number.isInteger(noteId.value) && noteId.value > 0)
const isEditing = ref(false)

const noteQuery = useNote(noteId, canFetch)
const summaryQuery = useNoteSummary(noteId, canFetch)
const updateNote = useUpdateNote(noteId)
const deleteNote = useDeleteNote()
const requestSummary = useRequestSummary(noteId)

const isSummarizing = computed(() => {
  const status = summaryQuery.data.value?.status
  return requestSummary.isPending.value || status === 'queued' || status === 'processing'
})

watch(noteQuery.error, (error) => {
  if (error)
    notifyApiError(error, 'Не удалось загрузить заметку')
})

watch(summaryQuery.error, (error) => {
  if (error instanceof ApiError && error.status === 404)
    return

  if (error)
    notifyApiError(error, 'Не удалось загрузить резюме')
})

async function onSave(values: NoteFormValues) {
  try {
    await updateNote.mutateAsync(values)
    isEditing.value = false
    toast.success('Заметка сохранена')
  }
  catch (error) {
    notifyApiError(error, 'Не удалось сохранить заметку')
  }
}

async function onDelete() {
  try {
    await deleteNote.mutateAsync(noteId.value)
    toast.success('Заметка удалена')
    router.push(routePaths.home)
  }
  catch (error) {
    notifyApiError(error, 'Не удалось удалить заметку')
  }
}

async function onRequestSummary() {
  try {
    await requestSummary.mutateAsync()
    toast.success('Резюмирование запущено')
  }
  catch (error) {
    notifyApiError(error, 'Не удалось запустить резюмирование')
  }
}
</script>

<template>
  <AppLayout>
    <div v-if="noteQuery.isLoading.value" class="flex flex-col gap-4">
      <Skeleton class="h-8 w-32" />
      <Skeleton class="h-10 w-3/4" />
      <Skeleton class="h-5 w-48" />
      <Skeleton class="h-64 w-full" />
    </div>

    <Empty v-else-if="!auth.isAuthenticated.value">
      <EmptyHeader>
        <EmptyTitle>Войдите в аккаунт</EmptyTitle>
        <EmptyDescription>
          После входа вы сможете открыть эту заметку.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>

    <Empty v-else-if="noteQuery.isError.value || !noteQuery.data.value">
      <EmptyHeader>
        <EmptyTitle>Заметка не найдена</EmptyTitle>
        <EmptyDescription>
          Она могла быть удалена или недоступна для этого аккаунта.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>

    <NoteViewPanel
      v-else
      :note="noteQuery.data.value"
      :summary="summaryQuery.data.value"
      :is-editing="isEditing"
      :is-saving="updateNote.isPending.value"
      :is-deleting="deleteNote.isPending.value"
      :is-summarizing="isSummarizing"
      @edit="isEditing = true"
      @save="onSave"
      @cancel="isEditing = false"
      @delete="onDelete"
      @request-summary="onRequestSummary"
    />
  </AppLayout>
</template>
