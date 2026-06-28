import type { NoteFormValues } from './types'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'

export const noteFormSchema = toTypedSchema(
  z.object({
    title: z.string().trim().min(1, 'Название заметки обязательно'),
    content: z.string().trim().min(1, 'Текст заметки обязателен'),
  }) satisfies z.ZodType<NoteFormValues>,
)
