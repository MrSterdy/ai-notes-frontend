<script setup lang="ts">
import { LogInIcon, UserPlusIcon } from '@lucide/vue'
import { computed, ref } from 'vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { useAuth } from '@/features/auth'
import { getErrorMessage } from '@/shared/api/errors'
import { authFormSchema } from '../model/schemas'

const open = defineModel<boolean>('open', { default: false })

const auth = useAuth()
const mode = ref<'login' | 'register'>('login')
const isSubmitting = ref(false)

const dialogTitle = computed(() => mode.value === 'login' ? 'Вход' : 'Регистрация')
const submitLabel = computed(() => mode.value === 'login' ? 'Войти' : 'Создать аккаунт')
const switchLabel = computed(() => mode.value === 'login' ? 'Создать аккаунт' : 'Уже есть аккаунт')

function switchMode() {
  mode.value = mode.value === 'login' ? 'register' : 'login'
}

async function onSubmit(values: Record<string, unknown>) {
  isSubmitting.value = true
  const formValues = {
    email: String(values.email ?? ''),
    password: String(values.password ?? ''),
  }

  try {
    if (mode.value === 'login') {
      await auth.login(formValues.email, formValues.password)
      toast.success('Вы вошли в аккаунт')
    }
    else {
      await auth.register(formValues.email, formValues.password)
      toast.success('Аккаунт создан')
    }

    open.value = false
  }
  catch (error) {
    toast.error(getErrorMessage(error, 'Не удалось выполнить действие'))
  }
  finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{{ dialogTitle }}</DialogTitle>
        <DialogDescription>
          Используйте email и пароль для доступа к своим заметкам.
        </DialogDescription>
      </DialogHeader>

      <Form
        v-slot="{ handleSubmit }"
        as=""
        :validation-schema="authFormSchema"
        :initial-values="{ email: '', password: '' }"
      >
        <form class="flex flex-col gap-4" @submit="handleSubmit($event, onSubmit)">
          <FormField v-slot="{ componentField }" name="email">
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  autocomplete="email"
                  :disabled="isSubmitting"
                  placeholder="user@example.com"
                  type="email"
                  v-bind="componentField"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

          <FormField v-slot="{ componentField }" name="password">
            <FormItem>
              <FormLabel>Пароль</FormLabel>
              <FormControl>
                <Input
                  autocomplete="current-password"
                  :disabled="isSubmitting"
                  placeholder="Минимум 8 символов"
                  type="password"
                  v-bind="componentField"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Button type="button" variant="secondary" :disabled="isSubmitting" @click="switchMode">
              <UserPlusIcon v-if="mode === 'login'" data-icon="inline-start" />
              <LogInIcon v-else data-icon="inline-start" />
              {{ switchLabel }}
            </Button>
            <Button type="submit" :disabled="isSubmitting">
              <Spinner v-if="isSubmitting" data-icon="inline-start" />
              <LogInIcon v-else-if="mode === 'login'" data-icon="inline-start" />
              <UserPlusIcon v-else data-icon="inline-start" />
              {{ submitLabel }}
            </Button>
          </div>
        </form>
      </Form>
    </DialogContent>
  </Dialog>
</template>
