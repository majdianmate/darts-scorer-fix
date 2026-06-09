'use client'

import { QueryProvider } from '#/integrations/tanstack-query/root-provider.tsx'
import { AuthProvider } from '#/components/providers/auth-provider.tsx'
import { ThemeProvider } from '#/components/providers/theme-provider.tsx'

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <AuthProvider>{children}</AuthProvider>
      </ThemeProvider>
    </QueryProvider>
  )
}
