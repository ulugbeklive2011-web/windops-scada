export interface Device {
  IMEI: string
  Device_Name: string | null
  Account_ID: string | number | null
  Parent_ID: string | number | null
  Region: string | null
  Site_Location: string | null
  GPS_Latitude: number | null
  GPS_Longitude: number | null
  db_name: string | null
  status: string | number | null
  windspeed: number | null
  power: number | null
}

export interface DevicePagination {
  total: number
  page: number
  limit: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

export interface DevicesResponse {
  success: boolean
  data: Device[]
  pagination: DevicePagination
}
