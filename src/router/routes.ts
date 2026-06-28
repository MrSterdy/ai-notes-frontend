export const routePaths = {
  home: '/',
  newNote: '/note/new',
  note: '/note/:id',
} as const

export function noteRoute(id: number) {
  return `/note/${id}`
}
