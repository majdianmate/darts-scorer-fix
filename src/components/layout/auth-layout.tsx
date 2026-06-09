import { Outlet } from '@tanstack/react-router'

export function AuthLayout() {
  return (
    <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
      <Outlet />
    </div>
  )
}
