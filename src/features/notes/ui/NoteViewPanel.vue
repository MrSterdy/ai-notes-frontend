<script setup lang="ts">
import type { GeneratedNoteSummary, NoteDetails, NoteFormValues } from '../model/types'
import { FileTextIcon, PenIcon, SparklesIcon, TrashIcon } from '@lucide/vue'
import { computed, ref, watch } from 'vue'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils.ts'
import BackToNotesLink from './BackToNotesLink.vue'
import NoteForm from './NoteForm.vue'

const props = withDefaults(defineProps<{
  note: NoteDetails
  summary?: GeneratedNoteSummary
  isEditing?: boolean
  isSaving?: boolean
  isDeleting?: boolean
  isSummarizing?: boolean
}>(), {
  isEditing: false,
  isSaving: false,
  isDeleting: false,
  isSummarizing: false,
})

const emit = defineEmits<{
  edit: []
  delete: []
  requestSummary: []
  save: [values: NoteFormValues]
  cancel: []
}>()

const showOriginal = ref(true)

const hasCompletedSummary = computed(() => props.summary?.status === 'completed' && Boolean(props.summary.text))
const visibleText = computed(() => {
  if (hasCompletedSummary.value && !showOriginal.value)
    return props.summary?.text ?? props.note.content

  return props.note.content
})
const summaryButtonLabel = computed(() => {
  if (props.isSummarizing)
    return 'Резюмирование'

  if (hasCompletedSummary.value)
    return showOriginal.value ? 'Показать резюме' : 'Показать оригинал'

  return 'Резюмировать'
})

watch(() => props.isSummarizing, (isSummarizing, wasSummarizing) => {
  if (wasSummarizing && !isSummarizing && hasCompletedSummary.value)
    showOriginal.value = false
})

watch(() => props.note.id, () => {
  showOriginal.value = true
})

function onSummaryClick() {
  if (hasCompletedSummary.value) {
    showOriginal.value = !showOriginal.value
    return
  }

  emit('requestSummary')
}
</script>

<template>
  <NoteForm
    v-if="isEditing || isSaving"
    :initial-values="{ title: note.title, content: note.content }"
    :is-saving="isSaving"
    :cancel-to="null"
    @cancel="emit('cancel')"
    @submit="emit('save', $event)"
  />

  <template v-else>
    <div class="flex flex-col gap-1.5 sm:gap-2">
      <BackToNotesLink />
      <h2 class="text-xl font-semibold sm:text-2xl lg:text-3xl">
        {{ note.title }}
      </h2>

      <div class="flex justify-between gap-2">
        <Button
          :disabled="isSummarizing"
          size="sm"
          type="button"
          variant="secondary"
          @click="onSummaryClick"
        >
          <FileTextIcon v-if="hasCompletedSummary && !showOriginal" data-icon="inline-start" />
          <SparklesIcon v-else data-icon="inline-start" />
          {{ summaryButtonLabel }}
        </Button>

        <div class="flex gap-2">
          <Button
            :disabled="isSummarizing || isDeleting"
            aria-label="Редактировать"
            size="icon-sm"
            type="button"
            variant="outline"
            @click="emit('edit')"
          >
            <PenIcon />
          </Button>
          <AlertDialog>
            <AlertDialogTrigger as-child>
              <Button
                :disabled="isSummarizing || isDeleting"
                aria-label="Удалить"
                size="icon-sm"
                type="button"
                variant="outline"
              >
                <TrashIcon />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Удалить эту заметку?</AlertDialogTitle>
                <AlertDialogDescription>
                  Действие необратимо. Заметка будет удалена навсегда.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter class="gap-2">
                <AlertDialogCancel class="mt-0 h-8">
                  Отмена
                </AlertDialogCancel>
                <AlertDialogAction class="h-8" @click="emit('delete')">
                  Удалить
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>

    <div class="relative">
      <p :class="cn('text-sm text-balance sm:text-base', isSummarizing && 'px-2 py-1')">
        {{ visibleText }}
      </p>
      <Skeleton v-if="isSummarizing" class="absolute inset-0 size-full" />
    </div>
  </template>
</template>
