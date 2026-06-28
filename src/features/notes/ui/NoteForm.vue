<script setup lang="ts">
import type { NoteFormValues } from '../model/types'
import { computed } from 'vue'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { noteFormSchema } from '../model/schemas'
import BackToNotesLink from './BackToNotesLink.vue'
import NoteEditorActions from './NoteEditorActions.vue'

const props = defineProps<{
  initialValues: NoteFormValues
  isSaving?: boolean
  cancelTo?: string | null
}>()

const emit = defineEmits<{
  submit: [values: NoteFormValues]
  cancel: []
}>()

const formId = `note-form-${Math.random().toString(36).slice(2)}`
const formKey = computed(() => `${props.initialValues.title}\0${props.initialValues.content}`)

function toNoteFormValues(values: Record<string, unknown>): NoteFormValues {
  return {
    title: String(values.title ?? ''),
    content: String(values.content ?? ''),
  }
}

function onSubmit(values: Record<string, unknown>) {
  const formValues = toNoteFormValues(values)

  emit('submit', {
    title: formValues.title.trim(),
    content: formValues.content.trim(),
  })
}
</script>

<template>
  <Form
    v-slot="{ handleSubmit }"
    :key="formKey"
    as=""
    :validation-schema="noteFormSchema"
    :initial-values="initialValues"
  >
    <form :id="formId" class="flex grow flex-col gap-4" @submit="handleSubmit($event, onSubmit)">
      <div class="flex flex-col gap-1.5 sm:gap-2">
        <BackToNotesLink />
        <FormField v-slot="{ componentField }" name="title">
          <FormItem>
            <FormLabel class="sr-only">
              Название заметки
            </FormLabel>
            <FormControl>
              <Input
                :disabled="isSaving"
                aria-label="Название заметки"
                class="px-2 text-lg font-semibold sm:px-4 md:h-10 md:text-xl"
                placeholder="Название заметки"
                v-bind="componentField"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <FormField v-slot="{ componentField }" name="content">
        <FormItem>
          <FormLabel class="sr-only">
            Текст заметки
          </FormLabel>
          <FormControl>
            <Textarea
              :disabled="isSaving"
              aria-label="Текст заметки"
              class="min-h-48 px-2 text-sm text-balance sm:px-4 lg:text-base"
              placeholder="Начните писать заметку..."
              v-bind="componentField"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <div class="hidden sm:block">
        <NoteEditorActions :is-saving="isSaving" :cancel-to="cancelTo" :form-id="formId" @cancel="emit('cancel')" />
      </div>
    </form>
  </Form>

  <footer class="fixed bottom-0 left-0 w-full px-4 pb-4 sm:hidden">
    <NoteEditorActions :is-saving="isSaving" :cancel-to="cancelTo" :form-id="formId" @cancel="emit('cancel')" />
  </footer>
</template>
