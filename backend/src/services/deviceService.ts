import type { RowDataPacket } from "mysql2";
import { databasePool } from "../config/database.js";

export interface DeviceRow extends RowDataPacket {
  IMEI: string;
  Device_Name: string | null;
  Account_ID: string | number | null;
  Parent_ID: string | number | null;
  Region: string | null;
  Site_Location: string | null;
  GPS_Latitude: number | null;
  GPS_Longitude: number | null;
  db_name: string | null;
  status: string | number | null;
  windspeed: number | null;
  power: number | null;
}

interface CountRow extends RowDataPacket {
  total: number;
}

export interface DeviceQueryOptions {
  page: number;
  limit: number;
  search?: string;
}

export interface PaginatedDevices {
  devices: DeviceRow[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function getDevices(
  options: DeviceQueryOptions,
): Promise<PaginatedDevices> {
  const { page, limit, search } = options;
  const offset = (page - 1) * limit;

  const searchValue = search?.trim() ?? "";
  const hasSearch = searchValue.length > 0;

  const whereClause = hasSearch
    ? `WHERE
        IMEI LIKE ?
        OR Device_Name LIKE ?
        OR Region LIKE ?
        OR Site_Location LIKE ?`
    : "";

  const searchPattern = `%${searchValue}%`;
  const searchParams = hasSearch
    ? [searchPattern, searchPattern, searchPattern, searchPattern]
    : [];

  const [countRows] = await databasePool.query<CountRow[]>(
    `SELECT COUNT(*) AS total
     FROM device_register
     ${whereClause}`,
    searchParams,
  );

  const total = Number(countRows[0]?.total ?? 0);

  const [devices] = await databasePool.query<DeviceRow[]>(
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
    ${whereClause}
    ORDER BY Device_Name ASC
    LIMIT ? OFFSET ?`,
    [...searchParams, limit, offset],
  );

  return {
    devices,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}
