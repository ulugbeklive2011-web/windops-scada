import type { RowDataPacket } from 'mysql2'
import { databasePool } from '../config/database.js'

export interface DeviceDetailsRow extends RowDataPacket {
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

export async function getDeviceByImei(
  imei: string,
): Promise<DeviceDetailsRow | null> {
  const normalizedImei = imei.trim()

  if (!normalizedImei) {
    return null
  }

  const [rows] = await databasePool.query<DeviceDetailsRow[]>(
    `SELECT
      IMEI,
      Device_Name,
      Account_ID,
      Parent_ID,
      Region,
      Site_Location,
      GPS_Latitude,
      GPS_Longitude,
      db_name,
      status,
      windspeed,
      power
    FROM device_register
    WHERE IMEI = ?
    LIMIT 1`,
    [normalizedImei],
  )

  return rows[0] ?? null
}