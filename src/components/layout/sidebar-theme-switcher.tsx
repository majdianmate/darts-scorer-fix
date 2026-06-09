'use client'

import { Monitor, Moon, Sun } from 'lucide-react'

import { useTheme } from '#/hooks/use-theme.ts'
import { cn } from '#/lib/utils.ts'
import { Button } from '#/components/ui/button.tsx'

const themes = [
  { value: 'light' as const, label: 'Light', icon: Sun },
  { value: 'dark' as const, label: 'Dark', icon: Moon },
  { value: 'system' as const, label: 'System', icon: Monitor },
]

export function SidebarThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex w-full min-w-0 gap-1 rounded-lg border border-border p-1">
      {themes.map(({ value, label, icon: Icon }) => (
        <Button
          key={value}
          type="button"
          variant="ghost"
          size="sm"
          className={cn(
            'min-w-0 flex-1 px-0',
            theme === value && 'bg-accent text-accent-foreground',
          )}
          onClick={() => setTheme(value)}
          aria-label={label}
          title={label}
        >
          <Icon className="size-4 shrink-0" />
        </Button>
      ))}
    </div>
  )
}
