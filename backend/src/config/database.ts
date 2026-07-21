import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const databasePort = Number(process.env.DB_PORT ?? 3306);

if (Number.isNaN(databasePort)) {
  throw new Error("DB_PORT must be a valid number.");
}

export const databasePool = mysql.createPool({
  host: process.env.DB_HOST ?? "127.0.0.1",
  port: databasePort,
  user: process.env.DB_USER ?? "root",
  password: process.env.DB_PASSWORD ?? "",
  database: process.env.DB_DATABASE ?? "va_master",

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  enableKeepAlive: true,
  keepAliveInitialDelay: 0,

  decimalNumbers: true,
  dateStrings: true,

  supportBigNumbers: true,
  bigNumberStrings: true,
});

export async function testDatabaseConnection(): Promise<void> {
  const connection = await databasePool.getConnection();

  try {
    await connection.query("SELECT 1");
    console.log("MySQL database connection successful.");
  } finally {
    connection.release();
  }
}