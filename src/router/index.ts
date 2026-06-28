import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHashHistory } from 'vue-router'
import { routePaths } from './routes'

const routes: RouteRecordRaw[] = [
  {
    path: routePaths.home,
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: routePaths.newNote,
    component: () => import('@/views/note/new/NewNoteView.vue'),
  },
  {
    path: routePaths.note,
    component: () => import('@/views/note/NoteView.vue'),
  },
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})
