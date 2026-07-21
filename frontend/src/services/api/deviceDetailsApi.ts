import apiClient from '../../api/client'
import type { DeviceDetailsResponse } from '../../types/deviceDetails'

export async function fetchDeviceDetails(
  imei: string,
): Promise<DeviceDetailsResponse> {
  const normalizedImei = imei.trim()

  if (!normalizedImei) {
    throw new Error('Device IMEI is required.')
  }

  const response = await apiClient.get<DeviceDetailsResponse>(
    `/devices/${encodeURIComponent(normalizedImei)}`,
  )

  return response.data
}