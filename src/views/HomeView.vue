<script setup lang="ts">
import { PlusIcon } from '@lucide/vue'
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuth } from '@/features/auth'
import { useNotesList } from '@/features/notes'
import NotesList from '@/features/notes/ui/NotesList.vue'
import { routePaths } from '@/router/routes'
import { notifyApiError } from '@/shared/api/notify'
import AppLayout from '@/shared/ui/AppLayout.vue'

const route = useRoute()
const auth = useAuth()

const listParams = computed(() => ({
  page: 1,
  limit: 20,
  q: typeof route.query.q === 'string' && route.query.q.trim() ? route.query.q.trim() : undefined,
}))

const notesQuery = useNotesList(listParams, computed(() => auth.isAuthenticated.value))
const showSkeleton = computed(() => notesQuery.isLoading.value || notesQuery.isFetching.value)

watch(notesQuery.error, (error) => {
  if (error)
    notifyApiError(error, 'Не удалось загрузить заметки')
})
</script>

<template>
  <AppLayout>
    <h1 class="text-xl font-semibold sm:text-2xl">
      Ваши заметки
    </h1>

    <div v-if="showSkeleton" class="flex flex-col gap-2 sm:grid sm:grid-cols-2 lg:grid-cols-3">
      <Skeleton v-for="item in 6" :key="item" class="h-24 rounded-md" />
    </div>

    <Empty v-else-if="!auth.isAuthenticated.value">
      <EmptyHeader>
        <EmptyTitle>Войдите в аккаунт</EmptyTitle>
        <EmptyDescription>
          После входа здесь появятся ваши заметки и поиск по ним.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>

    <Empty v-else-if="!notesQuery.data.value?.items.length">
      <EmptyHeader>
        <EmptyTitle>Заметок пока нет</EmptyTitle>
        <EmptyDescription>
          Создайте первую заметку, чтобы сохранить текст и получить AI-резюме.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>

    <NotesList v-else :notes="notesQuery.data.value.items" />

    <template #footer>
      <footer v-if="auth.isAuthenticated.value" class="fixed bottom-4 right-4 xl:bottom-6 xl:right-6">
        <Button size="icon" class="rounded-full sm:size-10 lg:size-12" as-child>
          <RouterLink :to="routePaths.newNote" aria-label="Создать заметку">
            <PlusIcon class="size-4 sm:size-6" />
          </RouterLink>
        </Button>
      </footer>
    </template>
  </AppLayout>
</template>
