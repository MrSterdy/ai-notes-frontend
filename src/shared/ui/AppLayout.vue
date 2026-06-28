<script setup lang="ts">
import AppHeader from './AppHeader.vue'
</script>

<template>
  <main class="flex min-h-dvh flex-col gap-6 px-4">
    <AppHeader />
    <section class="mx-auto flex w-full max-w-7xl grow flex-col gap-4">
      <slot />
    </section>
    <slot name="footer" />
  </main>
</template>
