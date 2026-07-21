import apiClient from '../../api/client'
import type { DevicesResponse } from '../../types/device'

export interface DeviceQueryParams {
  page: number
  limit: number
  search?: string
}

export async function fetchDevices(
  params: DeviceQueryParams,
): Promise<DevicesResponse> {
  const response = await apiClient.get<DevicesResponse>('/devices', {
    params: {
      page: params.page,
      limit: params.limit,
      search: params.search || undefined,
    },
  })

  return response.data
}
