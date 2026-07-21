import { useQuery } from '@tanstack/react-query'
import { fetchDeviceDetails } from '../services/api/deviceDetailsApi'

export function useDeviceDetails(imei: string | undefined) {
  const normalizedImei = imei?.trim() ?? ''

  return useQuery({
    queryKey: ['device-details', normalizedImei],
    queryFn: () => fetchDeviceDetails(normalizedImei),
    enabled: normalizedImei.length > 0,
    staleTime: 15000,
    retry: 1,
  })
}