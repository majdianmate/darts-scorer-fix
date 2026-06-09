'use client'

import { PanelLeftClose, PanelLeftOpen, Target } from 'lucide-react'

import { SidebarUserMenu } from '#/components/layout/sidebar-user-menu.tsx'
import { Button } from '#/components/ui/button.tsx'
import { useUIStore } from '#/stores/ui-store.ts'

export function AppHeader() {
  const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed)
  const toggleSidebar = useUIStore((state) => state.toggleSidebar)

  return (
    <header className="flex h-14 shrink-0 items-center justify-between bg-background px-4">
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          aria-label={sidebarCollapsed ? 'Open sidebar' : 'Close sidebar'}
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="size-5" />
          ) : (
            <PanelLeftClose className="size-5" />
          )}
        </Button>
        <Target className="size-6 text-foreground" strokeWidth={2.25} />
        <h1 className="text-lg font-bold tracking-tight">Darts Scorer</h1>
      </div>

      {sidebarCollapsed ? <SidebarUserMenu compact /> : null}
    </header>
  )
}
