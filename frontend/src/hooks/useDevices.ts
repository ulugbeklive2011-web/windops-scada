import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { fetchDevices } from '../services/api/deviceApi'

interface UseDevicesOptions {
  page: number
  limit: number
  search: string
}

export function useDevices({
  page,
  limit,
  search,
}: UseDevicesOptions) {
  return useQuery({
    queryKey: ['devices', page, limit, search],
    queryFn: () => fetchDevices({ page, limit, search }),
    placeholderData: keepPreviousData,
    staleTime: 15000,
    retry: 1,
  })
}
