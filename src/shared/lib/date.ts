const dateTimeFormatter = new Intl.DateTimeFormat('ru-RU', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export function formatDateTime(value: string) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime()))
    return value

  return dateTimeFormatter.format(date)
}
