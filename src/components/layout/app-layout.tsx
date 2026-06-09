import { Outlet } from '@tanstack/react-router'

export function AppLayout() {
  return (
    <div className="relative z-10 min-h-screen">
      <main className="mx-auto max-w-7xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
