<script setup lang="ts">
import { ArrowLeftIcon } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { routePaths } from '@/router/routes'
</script>

<template>
  <Button variant="link" class="h-auto justify-start gap-1 p-0! text-xs font-normal text-muted-foreground sm:text-sm" as-child>
    <RouterLink :to="routePaths.home">
      <ArrowLeftIcon data-icon="inline-start" />
      Ко всем заметкам
    </RouterLink>
  </Button>
</template>
