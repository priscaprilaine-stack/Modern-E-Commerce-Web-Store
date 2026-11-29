export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: number
  type: ToastType
  title: string
  message?: string
}

const TOAST_DURATION = 3500
let nextId = 0

export const useToast = () => {
  const toasts = useState<Toast[]>('toasts', () => [])

  const dismiss = (id: number) => {
    toasts.value = toasts.value.filter(toast => toast.id !== id)
  }

  const push = (toast: Omit<Toast, 'id'>) => {
    nextId += 1
    const id = nextId
    toasts.value = [...toasts.value, { id, ...toast }]
    if (import.meta.client) setTimeout(() => dismiss(id), TOAST_DURATION)
  }

  return { toasts, push, dismiss }
}
