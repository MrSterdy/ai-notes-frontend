<script setup lang="ts">
import type { NoteSummary } from '../model/types'
import { CalendarIcon } from '@lucide/vue'
import { noteRoute } from '@/router/routes'

defineProps<{
  note: NoteSummary
}>()
</script>

<template>
  <li class="rounded-md border border-border bg-card px-3 py-2">
    <RouterLink :to="noteRoute(note.id)" class="flex flex-col gap-3 sm:gap-2">
      <h3 class="text-sm sm:text-base lg:text-lg">
        {{ note.title }}
      </h3>
      <div class="flex items-center gap-1 text-xs text-muted-foreground sm:gap-2 lg:text-sm">
        <CalendarIcon class="size-3 lg:size-4" />
        {{ note.updatedAtLabel }}
      </div>
    </RouterLink>
  </li>
</template>
