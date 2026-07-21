import type { RowDataPacket } from "mysql2";
import { databasePool } from "../config/database.js";
import {
  getDeviceHealth,
  type DeviceHealth,
} from "../utils/deviceStatus.js";

interface MapDeviceRow extends RowDataPacket {
  IMEI: string;
  Device_Name: string | null;
  Account_ID: string | number | null;
  Parent_ID: string | number | null;
  Region: string | null;
  Site_Location: string | null;
  latitude: number;
  longitude: number;
  db_name: string | null;
  status: string | number | null;
  windspeed: number | null;
  power: number | null;
}

interface TotalDeviceRow extends RowDataPacket {
  total: number;
}

export interface MapDevice {
  imei: string;
  deviceName: string;
  accountId: string | null;
  parentId: string | null;
  region: string;
  siteLocation: string;
  latitude: number;
  longitude: number;
  databaseName: string | null;
  rawStatus: string;
  health: DeviceHealth;
  windSpeed: number | null;
  power: number | null;
}

export interface MapSummary {
  totalDevices: number;
  mappedDevices: number;
  unmappedDevices: number;
  online: number;
  offline: number;
  warning: number;
  fault: number;
  unknown: number;
}

export interface MapDevicesResult {
  devices: MapDevice[];
  summary: MapSummary;
}

function cleanText(value: unknown, fallback = "Not available"): string {
  const text = String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();

  return text || fallback;
}

function nullableId(value: unknown): string | null {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  return String(value);
}

function nullableNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const numberValue = Number(value);

  return Number.isFinite(numberValue) ? numberValue : null;
}

export async function getMapDevices(): Promise<MapDevicesResult> {
  const [totalRows] = await databasePool.query<TotalDeviceRow[]>(
    `SELECT COUNT(*) AS total
     FROM device_register`,
  );

  const [rows] = await databasePool.query<MapDeviceRow[]>(
    `SELECT
       IMEI,
       Device_Name,
       Account_ID,
       Parent_ID,
       Region,
       Site_Location,
       CAST(GPS_Latitude AS DECIMAL(10, 7)) AS latitude,
       CAST(GPS_Longitude AS DECIMAL(10, 7)) AS longitude,
       db_name,
       status,
       windspeed,
       power
     FROM device_register
     WHERE TRIM(COALESCE(GPS_Latitude, '')) <> ''
       AND TRIM(COALESCE(GPS_Longitude, '')) <> ''
       AND CAST(GPS_Latitude AS DECIMAL(10, 7)) BETWEEN -90 AND 90
       AND CAST(GPS_Longitude AS DECIMAL(10, 7)) BETWEEN -180 AND 180
     ORDER BY Region ASC, Site_Location ASC, Device_Name ASC`,
  );

  const devices: MapDevice[] = rows.map((row) => {
    const rawStatus = cleanText(row.status, "");

    return {
      imei: String(row.IMEI),
      deviceName: cleanText(row.Device_Name, "Unnamed device"),
      accountId: nullableId(row.Account_ID),
      parentId: nullableId(row.Parent_ID),
      region: cleanText(row.Region),
      siteLocation: cleanText(row.Site_Location),
      latitude: Number(row.latitude),
      longitude: Number(row.longitude),
      databaseName: row.db_name
        ? cleanText(row.db_name, "")
        : null,
      rawStatus,
      health: getDeviceHealth(rawStatus),
      windSpeed: nullableNumber(row.windspeed),
      power: nullableNumber(row.power),
    };
  });

  const healthCounts: Record<DeviceHealth, number> = {
    online: 0,
    offline: 0,
    warning: 0,
    fault: 0,
    unknown: 0,
  };

  for (const device of devices) {
    healthCounts[device.health] += 1;
  }

  const totalDevices = Number(totalRows[0]?.total ?? 0);
  const mappedDevices = devices.length;

  return {
    devices,
    summary: {
      totalDevices,
      mappedDevices,
      unmappedDevices: Math.max(totalDevices - mappedDevices, 0),
      online: healthCounts.online,
      offline: healthCounts.offline,
      warning: healthCounts.warning,
      fault: healthCounts.fault,
      unknown: healthCounts.unknown,
    },
  };
}