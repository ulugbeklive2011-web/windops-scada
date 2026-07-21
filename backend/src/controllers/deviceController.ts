import type { Request, Response, NextFunction } from "express";
import { getDevices } from "../services/deviceService.js";

export async function listDevices(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const requestedPage = Number(req.query.page ?? 1);
    const requestedLimit = Number(req.query.limit ?? 20);

    const page =
      Number.isInteger(requestedPage) && requestedPage > 0
        ? requestedPage
        : 1;

    const limit =
      Number.isInteger(requestedLimit) && requestedLimit > 0
        ? Math.min(requestedLimit, 100)
        : 20;

    const search =
      typeof req.query.search === "string"
        ? req.query.search
        : undefined;

    const result = await getDevices({
      page,
      limit,
      search,
    });

    res.json({
      success: true,
      data: result.devices,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
        hasNextPage: result.page < result.totalPages,
        hasPreviousPage: result.page > 1,
      },
    });
  } catch (error) {
    next(error);
  }
}
