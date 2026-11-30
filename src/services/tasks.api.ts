import { request, requestBlob } from './http'
import type { Task, TaskInput } from '@/types'

export const tasksApi = {
  list: (signal?: AbortSignal) => request<Task[]>('/api/tasks', { signal }),
  get: (id: string, signal?: AbortSignal) => request<Task>(`/api/tasks/${id}`, { signal }),
  create: (data: TaskInput) => request<Task>('/api/tasks', { method: 'POST', body: data }),
  // La API usa bloqueo optimista: hay que enviar la versión que se leyó.
  update: (id: string, changes: Partial<TaskInput>, version: number) =>
    request<Task>(`/api/tasks/${id}`, { method: 'PATCH', body: { ...changes, version } }),
  remove: (id: string) => request<null>(`/api/tasks/${id}`, { method: 'DELETE' }),
  uploadAttachment: (id: string, file: File) => {
    const form = new FormData()
    form.append('archivo', file)
    return request<Task>(`/api/tasks/${id}/attachment`, { method: 'POST', body: form })
  },
  // El adjunto se pide con fetch (y no con un enlace) para que viaje la cookie de sesión
  // aunque la API esté en otro dominio.
  downloadAttachment: (id: string) => requestBlob(`/api/tasks/${id}/attachment`),
}
