import type { Device } from './device'

export interface DeviceDetailsResponse {
  success: boolean
  data: Device
}

export interface DeviceDetailsErrorResponse {
  success: false
  message: string
}