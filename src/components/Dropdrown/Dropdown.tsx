'use client'

import { MoreHorizontal, MoreVertical } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { FC } from 'react'

import { cn } from '#/lib/utils.ts'
import { Button } from '#/components/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu.tsx'

export interface DropdownItemProps {
  label: string
  onClick: () => void
  icon?: LucideIcon
  disabled?: boolean
  className?: string
  variant?: 'default' | 'destructive'
  render?: boolean
}

type DropdownProps = {
  items: DropdownItemProps[]
  triggerLabel?: string
  align?: 'start' | 'center' | 'end'
  side?: 'top' | 'right' | 'bottom' | 'left'
  contentClassName?: string
  className?: string
}

const Dropdown: FC<DropdownProps> = ({
  items,
  triggerLabel = 'Open menu',
  align = 'end',
  side = 'bottom',
  contentClassName,
  className,
}) => {
  const visibleItems = items.filter((item) => item.render !== false)

  if (!visibleItems.length) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={className}
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={triggerLabel}
          />
        }
      >
        <MoreVertical className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        side={side}
        className={cn('w-52', contentClassName)}
      >
        {visibleItems.map((item) => {
          const Icon = item.icon

          return (
            <DropdownMenuItem
              key={item.label}
              variant={item.variant}
              disabled={item.disabled}
              className={item.className}
              onClick={item.onClick}
            >
              {Icon ? <Icon className="size-4" /> : null}
              {item.label}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default Dropdown
