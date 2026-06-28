<script setup lang="ts">
import type { NoteSummary } from '../model/types'
import NoteCard from './NoteCard.vue'

defineProps<{
  notes: NoteSummary[]
}>()
</script>

<template>
  <ul class="flex flex-col gap-2 sm:grid sm:grid-cols-2 lg:grid-cols-3">
    <NoteCard v-for="note in notes" :key="note.id" :note="note" />
  </ul>
</template>
