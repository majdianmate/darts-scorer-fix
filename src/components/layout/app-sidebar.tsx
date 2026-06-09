'use client'

import { Link, useRouterState } from '@tanstack/react-router'
import {
  LayoutDashboard,
  Swords,
  Users,
  UserPlus,
  Settings,
  ScrollText,
  MessageSquare,
  type LucideIcon,
} from 'lucide-react'

import { cn } from '#/lib/utils.ts'
import { SidebarThemeSwitcher } from '#/components/layout/sidebar-theme-switcher.tsx'
import { SidebarUserMenu } from '#/components/layout/sidebar-user-menu.tsx'
import { useFriends } from '#/hooks/use-friends.ts'
import { SIDEBAR_WIDTH, useUIStore } from '#/stores/ui-store.ts'

const mainNav: { to: string; label: string; icon: LucideIcon }[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/matches', label: 'Matches', icon: Swords },
  { to: '/clubs', label: 'Clubs', icon: Users },
  { to: '/friends', label: 'Friends', icon: UserPlus },
]

const secondaryNav: { to: string; label: string; icon: LucideIcon }[] = [
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/patch-notes', label: 'Patch Notes', icon: ScrollText },
  { to: '/feedbacks', label: 'Feedback', icon: MessageSquare },
]

function NavLink({
  to,
  label,
  icon: Icon,
  badge,
}: {
  to: string
  label: string
  icon: LucideIcon
  badge?: number
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isActive = pathname === to

  return (
    <Link
      to={to}
      className={cn(
        'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
        isActive
          ? 'bg-sidebar-accent text-sidebar-accent-foreground'
          : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
      )}
    >
      <Icon className="size-4 shrink-0" strokeWidth={2} />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {badge && badge > 0 ? (
        <span className="ml-auto inline-flex min-w-5 shrink-0 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold leading-none text-primary-foreground">
          {badge}
        </span>
      ) : null}
    </Link>
  )
}

export function AppSidebar() {
  const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed)
  const { incomingRequests } = useFriends()
  const incomingRequestCount = incomingRequests.length

  return (
    <aside
      className={cn(
        'flex shrink-0 flex-col overflow-hidden bg-background text-foreground transition-[width,border-color] duration-300 ease-in-out',
        sidebarCollapsed ? 'w-0 border-transparent' : 'w-56',
      )}
      style={{ width: sidebarCollapsed ? 0 : SIDEBAR_WIDTH }}
      aria-hidden={sidebarCollapsed}
    >
      <div className="flex h-full min-w-0 flex-col overflow-hidden" style={{ width: SIDEBAR_WIDTH }}>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Main
          </p>
          {mainNav.map((item) => (
            <NavLink
              key={item.to}
              {...item}
              badge={item.to === '/friends' ? incomingRequestCount : undefined}
            />
          ))}

          <p className="mt-6 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Secondary
          </p>
          {secondaryNav.map((item) => (
            <NavLink key={item.to} {...item} />
          ))}
        </nav>

        <footer className="shrink-0 space-y-2 border-t border-border p-3">
          <SidebarThemeSwitcher />
          <SidebarUserMenu />
        </footer>
      </div>
    </aside>
  )
}
