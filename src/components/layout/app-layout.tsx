'use client'

import { Outlet } from '@tanstack/react-router'

import { AppHeader } from '#/components/layout/app-header.tsx'
import { AppSidebar } from '#/components/layout/app-sidebar.tsx'
import { useUIStore } from '#/stores/ui-store'
import { cn } from '#/lib/utils'

export function AppLayout() {
  const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed)
  return (
    <div className="relative z-10 flex h-screen w-full overflow-hidden bg-background">
      <AppSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader />

        <main className={cn("min-h-0 flex-1 overflow-auto bg-muted p-6 rounded-tl-lg", sidebarCollapsed ? "rounded-tl-none" : "")}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
