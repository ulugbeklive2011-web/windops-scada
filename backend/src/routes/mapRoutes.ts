import { Router } from "express";
import { listMapDevices } from "../controllers/mapController.js";

const mapRouter = Router();

mapRouter.get("/devices", listMapDevices);

export default mapRouter;