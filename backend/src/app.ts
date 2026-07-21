import express from "express";
import cors from "cors";
import type { Request, Response, NextFunction } from "express";
import deviceRouter from "./routes/deviceRoutes.js";
import mapRouter from "./routes/mapRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  }),
);

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "WindOps SCADA API",
    health: "/api/health",
    devices: "/api/devices",
    mapDevices: "/api/map/devices",
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "WindOps SCADA backend is running.",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/devices", deviceRouter);
app.use("/api/map", mapRouter);

app.use(
  (
    error: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction,
  ) => {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  },
);

export default app;