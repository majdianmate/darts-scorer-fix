import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type FriendsView = 'cards' | 'list'

type UIState = {
  sidebarCollapsed: boolean
  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  addFriendsDialogOpen: boolean
  setAddFriendsDialogOpen: (open: boolean) => void
  openAddFriendsDialog: () => void
  closeAddFriendsDialog: () => void
  friendsView: FriendsView
  setFriendsView: (view: FriendsView) => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
      addFriendsDialogOpen: false,
      setAddFriendsDialogOpen: (open) => set({ addFriendsDialogOpen: open }),
      openAddFriendsDialog: () => set({ addFriendsDialogOpen: true }),
      closeAddFriendsDialog: () => set({ addFriendsDialogOpen: false }),
      friendsView: 'cards',
      setFriendsView: (view) => set({ friendsView: view }),
    }),
    {
      name: 'darts-scorer-ui',
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        friendsView: state.friendsView,
      }),
    },
  ),
)

export const SIDEBAR_WIDTH = 224
