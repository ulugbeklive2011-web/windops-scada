export type DeviceHealth =
  | 'online'
  | 'offline'
  | 'warning'
  | 'fault'
  | 'unknown'

export interface MapDevice {
  imei: string
  deviceName: string
  accountId: string
  parentId: string
  region: string
  siteLocation: string
  latitude: number
  longitude: number
  databaseName: string
  rawStatus: string
  health: DeviceHealth
  windSpeed: number | null
  power: number | null
}

export interface MapSummary {
  totalDevices: number
  mappedDevices: number
  unmappedDevices: number
  online: number
  offline: number
  warning: number
  fault: number
  unknown: number
}

export interface MapApiResponse {
  success: boolean
  data: MapDevice[]
  summary: MapSummary
  meta: {
    generatedAt: string
  }
}