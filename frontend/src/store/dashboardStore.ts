import { create } from 'zustand'

type DashboardState = {
  selectedTurbineId: string
  lastUpdated: Date
  refreshCount: number
  setSelectedTurbineId: (id: string) => void
  refreshDashboard: () => void
}

export const useDashboardStore = create<DashboardState>((set) => ({
  selectedTurbineId: 'all',
  lastUpdated: new Date(),
  refreshCount: 0,

  setSelectedTurbineId: (id) =>
    set({
      selectedTurbineId: id,
      lastUpdated: new Date(),
    }),

  refreshDashboard: () =>
    set((state) => ({
      lastUpdated: new Date(),
      refreshCount: state.refreshCount + 1,
    })),
}))