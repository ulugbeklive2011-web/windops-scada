export type DeviceHealth =
  | 'online'
  | 'offline'
  | 'warning'
  | 'fault'
  | 'unknown'

const ONLINE_PATTERNS = [
  'RUNNING',
  'RUNNING G1',
  'RUNNING G2',
  'M/C RUNNING',
  'ONLINE',
  'ACTIVE',
]

const OFFLINE_PATTERNS = [
  'OFFLINE',
  'STOPPED',
  'SHUTDOWN',
]

const WARNING_PATTERNS = [
  'WARNING',
  'MAINTENANCE',
]

const FAULT_PATTERNS = [
  'FAULT',
  'TRIP',
  'ERROR',
  'ALARM',
]

function normalize(value: unknown): string {
  return String(value ?? '')
    .trim()
    .toUpperCase()
}

export function getDeviceHealth(status: unknown): DeviceHealth {
  const text = normalize(status)

  if (!text) return 'unknown'

  if (ONLINE_PATTERNS.some(v => text.includes(v)))
    return 'online'

  if (FAULT_PATTERNS.some(v => text.includes(v)))
    return 'fault'

  if (WARNING_PATTERNS.some(v => text.includes(v)))
    return 'warning'

  if (OFFLINE_PATTERNS.some(v => text.includes(v)))
    return 'offline'

  return 'unknown'
}