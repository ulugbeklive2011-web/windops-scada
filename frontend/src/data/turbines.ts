export type TurbineDashboardData = {
  id: string
  name: string
  windSpeed: number
  maxWindSpeed: number
  direction: number
  directionLabel: string
  gustSpeed: number
  activePower: number
  maxPower: number
  energyToday: number
  mtdEnergy: number
  onlineTurbines: number
  totalTurbines: number
  statusLabel: string
  capacityFactor: number
  availability: number
}

export const turbineDashboardData: Record<
  string,
  TurbineDashboardData
> = {
  all: {
    id: 'all',
    name: 'All Turbines',
    windSpeed: 5.6,
    maxWindSpeed: 12.3,
    direction: 225,
    directionLabel: 'SW',
    gustSpeed: 15.8,
    activePower: 1.25,
    maxPower: 2.1,
    energyToday: 18.76,
    mtdEnergy: 563.45,
    onlineTurbines: 28,
    totalTurbines: 30,
    statusLabel: 'Online',
    capacityFactor: 23.7,
    availability: 93.3,
  },

  'WTG-01': {
    id: 'WTG-01',
    name: 'WTG-01',
    windSpeed: 5.4,
    maxWindSpeed: 11.8,
    direction: 226,
    directionLabel: 'SW',
    gustSpeed: 14.6,
    activePower: 1.28,
    maxPower: 2.1,
    energyToday: 6.35,
    mtdEnergy: 181.2,
    onlineTurbines: 1,
    totalTurbines: 1,
    statusLabel: 'Online',
    capacityFactor: 24.1,
    availability: 98.4,
  },

  'WTG-02': {
    id: 'WTG-02',
    name: 'WTG-02',
    windSpeed: 6.1,
    maxWindSpeed: 13.2,
    direction: 224,
    directionLabel: 'SW',
    gustSpeed: 16.1,
    activePower: 1.45,
    maxPower: 2.1,
    energyToday: 7.02,
    mtdEnergy: 194.7,
    onlineTurbines: 1,
    totalTurbines: 1,
    statusLabel: 'Online',
    capacityFactor: 27.3,
    availability: 97.9,
  },

  'WTG-03': {
    id: 'WTG-03',
    name: 'WTG-03',
    windSpeed: 4.8,
    maxWindSpeed: 10.9,
    direction: 223,
    directionLabel: 'SW',
    gustSpeed: 13.2,
    activePower: 0.98,
    maxPower: 2.1,
    energyToday: 5.12,
    mtdEnergy: 157.5,
    onlineTurbines: 1,
    totalTurbines: 1,
    statusLabel: 'Online',
    capacityFactor: 20.5,
    availability: 95.8,
  },

  'WTG-04': {
    id: 'WTG-04',
    name: 'WTG-04',
    windSpeed: 3.2,
    maxWindSpeed: 9.4,
    direction: 221,
    directionLabel: 'SW',
    gustSpeed: 11.6,
    activePower: 0.45,
    maxPower: 2.1,
    energyToday: 2.68,
    mtdEnergy: 93.8,
    onlineTurbines: 0,
    totalTurbines: 1,
    statusLabel: 'Warning',
    capacityFactor: 11.4,
    availability: 72.6,
  },
}