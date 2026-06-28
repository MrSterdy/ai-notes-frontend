<script setup lang="ts">
import { CheckIcon } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { routePaths } from '@/router/routes'

defineProps<{
  isSaving?: boolean
  cancelTo?: string | null
  formId?: string
}>()

const emit = defineEmits<{
  cancel: []
}>()
</script>

<template>
  <div class="grid grid-cols-2 gap-2 sm:flex sm:justify-end">
    <Button v-if="cancelTo !== null" :disabled="isSaving" class="h-8" variant="secondary" as-child>
      <RouterLink :to="cancelTo ?? routePaths.home">
        Отмена
      </RouterLink>
    </Button>
    <Button v-else :disabled="isSaving" class="h-8" type="button" variant="secondary" @click="emit('cancel')">
      Отмена
    </Button>
    <Button :disabled="isSaving" :form="formId" class="h-8" type="submit">
      <Spinner v-if="isSaving" data-icon="inline-start" />
      <CheckIcon v-else data-icon="inline-start" />
      <template v-if="isSaving">
        Сохранение...
      </template>
      <template v-else>
        Сохранить
      </template>
    </Button>
  </div>
</template>
