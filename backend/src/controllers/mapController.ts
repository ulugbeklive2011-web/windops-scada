import type {
  Request,
  Response,
  NextFunction,
} from "express";
import { getMapDevices } from "../services/mapService.js";

export async function listMapDevices(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = await getMapDevices();

    res.json({
      success: true,
      data: result.devices,
      summary: result.summary,
      meta: {
        generatedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
}