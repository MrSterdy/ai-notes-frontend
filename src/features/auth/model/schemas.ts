import type { AuthFormValues } from './types'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'

export const authFormSchema = toTypedSchema(
  z.object({
    email: z.string().email('Введите корректный email'),
    password: z.string().min(8, 'Минимум 8 символов'),
  }) satisfies z.ZodType<AuthFormValues>,
)
