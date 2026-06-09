import { toast } from 'sonner'

export function toastError(error: unknown, fallback = 'Something went wrong.') {
  const message =
    error instanceof Error && error.message ? error.message : fallback
  toast.error(message)
}
