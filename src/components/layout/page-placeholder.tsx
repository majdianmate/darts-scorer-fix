import type * as React from 'react'

type PagePlaceholderProps = {
  title: string
  description?: string
  children?: React.ReactNode
}

export function PagePlaceholder({
  title,
  description,
  children,
}: PagePlaceholderProps) {
  return (
    <div className="space-y-2">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      {description ? (
        <p className="text-muted-foreground">{description}</p>
      ) : null}
      {children}
    </div>
  )
}
