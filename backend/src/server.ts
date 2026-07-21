import dotenv from "dotenv";
import app from "./app.js";
import { testDatabaseConnection } from "./config/database.js";

dotenv.config();

const port = Number(process.env.PORT ?? 5000);

if (Number.isNaN(port)) {
  throw new Error("PORT must be a valid number.");
}

async function startServer(): Promise<void> {
  try {
    await testDatabaseConnection();

    app.listen(port, () => {
      console.log(`WindOps SCADA backend running on port ${port}`);
      console.log(`Health check: http://localhost:${port}/api/health`);
      console.log(`Devices API: http://localhost:${port}/api/devices`);
    });
  } catch (error) {
    console.error("Backend startup failed:", error);
    process.exit(1);
  }
}

startServer();
