<script setup lang="ts">
import type { NoteFormValues } from '@/features/notes'
import { useRouter } from 'vue-router'
import { toast } from 'vue-sonner'
import { useCreateNote } from '@/features/notes'
import NoteForm from '@/features/notes/ui/NoteForm.vue'
import { noteRoute } from '@/router/routes'
import { notifyApiError } from '@/shared/api/notify'
import AppLayout from '@/shared/ui/AppLayout.vue'

const router = useRouter()
const createNote = useCreateNote()

const emptyNoteForm: NoteFormValues = {
  title: '',
  content: '',
}

async function onSubmit(values: NoteFormValues) {
  try {
    const note = await createNote.mutateAsync(values)
    toast.success('Заметка создана')
    router.push(noteRoute(note.id))
  }
  catch (error) {
    notifyApiError(error, 'Не удалось создать заметку')
  }
}
</script>

<template>
  <AppLayout>
    <NoteForm
      :initial-values="emptyNoteForm"
      :is-saving="createNote.isPending.value"
      @submit="onSubmit"
    />
  </AppLayout>
</template>
