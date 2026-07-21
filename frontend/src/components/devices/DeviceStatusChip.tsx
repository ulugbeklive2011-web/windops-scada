import { Chip } from '@mui/material'
import type { ChipProps } from '@mui/material/Chip'
import {
  getDeviceHealth,
  type DeviceHealth,
} from '../../utils/deviceStatus'

interface DeviceStatusChipProps {
  status: unknown
  showRawStatus?: boolean
}

const STATUS_CONFIG: Record<
  DeviceHealth,
  {
    label: string
    color: ChipProps['color']
    variant: ChipProps['variant']
  }
> = {
  online: {
    label: 'Online',
    color: 'success',
    variant: 'filled',
  },
  offline: {
    label: 'Offline',
    color: 'default',
    variant: 'outlined',
  },
  warning: {
    label: 'Warning',
    color: 'warning',
    variant: 'filled',
  },
  fault: {
    label: 'Fault',
    color: 'error',
    variant: 'filled',
  },
  unknown: {
    label: 'Unknown',
    color: 'default',
    variant: 'outlined',
  },
}

function DeviceStatusChip({
  status,
  showRawStatus = false,
}: DeviceStatusChipProps) {
  const health = getDeviceHealth(status)
  const config = STATUS_CONFIG[health]
  const rawStatus = String(status ?? '').trim()

  const label =
    showRawStatus && rawStatus
      ? `${config.label} · ${rawStatus}`
      : config.label

  return (
    <Chip
      size="small"
      label={label}
      color={config.color}
      variant={config.variant}
      sx={{
        minWidth: showRawStatus ? 120 : 82,
        fontWeight: 700,
        justifyContent: 'center',
      }}
    />
  )
}

export default DeviceStatusChip