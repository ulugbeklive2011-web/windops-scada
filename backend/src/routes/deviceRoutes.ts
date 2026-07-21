import { Router } from 'express'
import { listDevices } from '../controllers/deviceController.js'
import { showDeviceDetails } from '../controllers/deviceDetailsController.js'

const deviceRouter = Router()

deviceRouter.get('/', listDevices)
deviceRouter.get('/:imei', showDeviceDetails)

export default deviceRouter