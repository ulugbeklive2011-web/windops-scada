export type DeviceHealth =
  | 'online'
  | 'offline'
  | 'warning'
  | 'fault'
  | 'unknown'

function normalizeStatus(value: unknown): string {
  return String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase()
}

const ONLINE_EXACT = new Set([
  'RUN',
  'RUNNING',
  'RUNNING G1',
  'RUNNING G2',
  'M/C RUNNING',
  'OPERATEG1',
  'OPERATEG2',
  'ONLINE',
  'ACTIVE',
])

const OFFLINE_EXACT = new Set([
  'OFFLINE',
  'STOPPED',
  'SHUTDOWN',
  'MANUAL STOP',
  'PAUSE',
])

const WARNING_PATTERNS = [
  'KEY PRESSED',
  'FREE-WHEELING',
  'BRAKING PROGRAM',
  'STARTING',
  'STARTUP',
  'PAUSE :',
  'PAUSE:',
  'MAINTENANCE',
  'WARNING',
]

const FAULT_PATTERNS = [
  'FAULT',
  'TRIP',
  'ERROR',
  'ALARM',
  'EMERG',
  'GRID DROP',
  'GRIDDROP',
  'LOW VOLTAGE',
  'NO MACHINE FRAME',
  'NOMACHINEFRAME',
  'OVERSPEED',
  'PHASESEQUEN',
  'HOST-SLAVE',
  'HYDRAULIC',
  'THERMO',
  'YAW INDICATOR',
]

function containsPattern(
  status: string,
  patterns: readonly string[],
): boolean {
  return patterns.some(pattern => status.includes(pattern))
}

export function getDeviceHealth(status: unknown): DeviceHealth {
  const normalized = normalizeStatus(status)

  if (!normalized) {
    return 'unknown'
  }

  if (ONLINE_EXACT.has(normalized)) {
    return 'online'
  }

  if (OFFLINE_EXACT.has(normalized)) {
    return 'offline'
  }

  if (containsPattern(normalized, FAULT_PATTERNS)) {
    return 'fault'
  }

  if (containsPattern(normalized, WARNING_PATTERNS)) {
    return 'warning'
  }

  return 'unknown'
}

export function getNormalizedDeviceStatus(status: unknown): string {
  return normalizeStatus(status)
}