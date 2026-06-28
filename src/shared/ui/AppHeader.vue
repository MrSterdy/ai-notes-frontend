<script setup lang="ts">
import { LogInIcon, LogOutIcon, SearchIcon } from '@lucide/vue'
import { useDebounceFn } from '@vueuse/core'
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { useAuth } from '@/features/auth'
import AuthDialog from '@/features/auth/ui/AuthDialog.vue'
import { routePaths } from '@/router/routes'

const route = useRoute()
const router = useRouter()
const auth = useAuth()
const isAuthDialogOpen = ref(false)
const search = ref(String(route.query.q ?? ''))

const applySearch = useDebounceFn((value: string) => {
  const q = value.trim()
  const query = { ...route.query }

  if (q)
    query.q = q
  else
    delete query.q

  if (route.path === routePaths.home)
    router.replace({ query })
  else
    router.push({ path: routePaths.home, query })
}, 350)

watch(() => route.query.q, (value) => {
  search.value = typeof value === 'string' ? value : ''
})

function onSearchInput(value: string | number) {
  search.value = String(value)
  applySearch(search.value)
}

function logout() {
  auth.logout()
  toast.success('Вы вышли из аккаунта')
}
</script>

<template>
  <header class="pt-3">
    <div class="mx-auto flex w-full max-w-7xl items-center justify-between gap-2">
      <RouterLink to="/" class="mr-2 whitespace-nowrap text-lg font-black uppercase sm:text-xl md:text-2xl">
        AI Notes
      </RouterLink>

      <div class="flex items-center gap-2 sm:gap-4">
        <InputGroup class="h-8 w-full sm:h-9 md:w-64 lg:w-96">
          <InputGroupInput
            :disabled="!auth.isAuthenticated.value"
            :model-value="search"
            class="w-full text-sm sm:text-base"
            placeholder="Поиск..."
            @update:model-value="onSearchInput"
          />
          <InputGroupAddon class="pl-2 sm:pl-4">
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>

        <Button
          v-if="auth.isAuthenticated.value"
          size="icon-sm"
          class="sm:size-9"
          variant="outline"
          aria-label="Выйти"
          @click="logout"
        >
          <LogOutIcon />
        </Button>
        <Button v-else size="sm" class="sm:h-9" @click="isAuthDialogOpen = true">
          <LogInIcon data-icon="inline-start" />
          Войти
        </Button>
      </div>
    </div>
  </header>

  <AuthDialog v-model:open="isAuthDialogOpen" />
</template>
