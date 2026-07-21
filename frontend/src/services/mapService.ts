import axios from 'axios'
import type { MapApiResponse } from '../types/map'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api',
  timeout: 10000,
})

export async function getMapDevices(): Promise<MapApiResponse> {
  const response = await api.get<MapApiResponse>('/map/devices')

  return response.data
}