import { useQuery } from '@tanstack/react-query'
import { getMapDevices } from '../services/mapService'

export const mapDevicesQueryKey = ['map-devices'] as const

export function useMapDevices() {
  return useQuery({
    queryKey: mapDevicesQueryKey,
    queryFn: getMapDevices,
    staleTime: 30_000,
    refetchInterval: 30_000,
    refetchOnWindowFocus: true,
    retry: 2,
  })
}