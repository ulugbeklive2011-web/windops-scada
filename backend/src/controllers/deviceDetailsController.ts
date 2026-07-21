import type {
  NextFunction,
  Request,
  Response,
} from 'express'
import { getDeviceByImei } from '../services/deviceDetailsService.js'

export async function showDeviceDetails(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const imei =
      typeof req.params.imei === 'string'
        ? decodeURIComponent(req.params.imei).trim()
        : ''

    if (!imei) {
      res.status(400).json({
        success: false,
        message: 'Device IMEI is required.',
      })

      return
    }

    const device = await getDeviceByImei(imei)

    if (!device) {
      res.status(404).json({
        success: false,
        message: 'Device not found.',
      })

      return
    }

    res.json({
      success: true,
      data: device,
    })
  } catch (error) {
    next(error)
  }
}