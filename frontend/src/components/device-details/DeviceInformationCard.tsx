import {
  Box,
  Chip,
  Divider,
  Paper,
  Typography,
} from '@mui/material'
import type { Device } from '../../types/device'

interface DeviceInformationCardProps {
  device: Device
}

interface InformationItemProps {
  label: string
  value: string | number | null | undefined
  accent: string
  background: string
  suffix?: string
  monospace?: boolean
}

function formatValue(
  value: string | number | null | undefined,
): string {
  if (
    value === null ||
    value === undefined ||
    String(value).trim() === ''
  ) {
    return '-'
  }

  return String(value)
}

function getStatusPresentation(
  status: string | number | null | undefined,
) {
  const normalizedStatus = String(status ?? '')
    .trim()
    .toLowerCase()

  const isGood =
    normalizedStatus.includes('running') ||
    normalizedStatus.includes('online') ||
    normalizedStatus.includes('active') ||
    normalizedStatus.includes('normal')

  const isWarning =
    normalizedStatus.includes('warning') ||
    normalizedStatus.includes('idle') ||
    normalizedStatus.includes('standby')

  const isBad =
    normalizedStatus.includes('offline') ||
    normalizedStatus.includes('stopped') ||
    normalizedStatus.includes('fault') ||
    normalizedStatus.includes('alarm') ||
    normalizedStatus.includes('error') ||
    normalizedStatus.includes('trip')

  if (isGood) {
    return {
      label: `Online · ${formatValue(status)}`,
      foreground: '#15803d',
      background: '#ecfdf3',
      border: '#86efac',
      dot: '#22c55e',
      cardAccent: '#16a34a',
      cardBackground: '#f0fdf4',
    }
  }

  if (isWarning) {
    return {
      label: formatValue(status),
      foreground: '#b45309',
      background: '#fffbeb',
      border: '#fcd34d',
      dot: '#f59e0b',
      cardAccent: '#d97706',
      cardBackground: '#fffaf0',
    }
  }

  if (isBad) {
    return {
      label: formatValue(status),
      foreground: '#b91c1c',
      background: '#fef2f2',
      border: '#fca5a5',
      dot: '#ef4444',
      cardAccent: '#dc2626',
      cardBackground: '#fff5f5',
    }
  }

  return {
    label: formatValue(status),
    foreground: '#475569',
    background: '#f8fafc',
    border: '#cbd5e1',
    dot: '#64748b',
    cardAccent: '#64748b',
    cardBackground: '#f8fafc',
  }
}

function InformationItem({
  label,
  value,
  accent,
  background,
  suffix,
  monospace = false,
}: InformationItemProps) {
  const formattedValue = formatValue(value)

  const displayedValue =
    formattedValue !== '-' && suffix
      ? `${formattedValue} ${suffix}`
      : formattedValue

  return (
    <Box
      sx={{
        position: 'relative',
        minWidth: 0,
        minHeight: 104,
        p: 2,
        pl: 2.25,
        overflow: 'hidden',
        borderRadius: 2.5,
        border: '1px solid',
        borderColor: `${accent}30`,
        background,
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
        transition: 'transform 160ms ease, box-shadow 160ms ease',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: 4,
          backgroundColor: accent,
        },
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 12px 28px rgba(15, 23, 42, 0.09)',
        },
      }}
    >
      <Typography
        variant="caption"
        sx={{
          display: 'block',
          mb: 1,
          color: accent,
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: 0.7,
        }}
      >
        {label}
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: '#0f172a',
          fontWeight: 800,
          fontFamily: monospace ? 'monospace' : undefined,
          overflowWrap: 'anywhere',
        }}
      >
        {displayedValue}
      </Typography>
    </Box>
  )
}

function DeviceInformationCard({
  device,
}: DeviceInformationCardProps) {
  const latitude = formatValue(device.GPS_Latitude)
  const longitude = formatValue(device.GPS_Longitude)

  const coordinates =
    latitude !== '-' && longitude !== '-'
      ? `${latitude}, ${longitude}`
      : '-'

  const statusPresentation = getStatusPresentation(device.status)

  return (
    <Paper
      elevation={0}
      sx={{
        overflow: 'hidden',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'rgba(148, 163, 184, 0.28)',
        backgroundColor: '#f8fafc',
        boxShadow: '0 18px 48px rgba(2, 12, 27, 0.18)',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          p: {
            xs: 2.5,
            md: 3.5,
          },
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: {
            xs: 'flex-start',
            sm: 'center',
          },
          flexDirection: {
            xs: 'column',
            sm: 'row',
          },
          gap: 2.5,
          background:
            'linear-gradient(135deg, #ffffff 0%, #f8fbff 52%, #eef6ff 100%)',
          '&::after': {
            content: '""',
            position: 'absolute',
            width: 240,
            height: 240,
            right: -90,
            top: -125,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(37,99,235,0.13) 0%, rgba(37,99,235,0) 70%)',
          },
        }}
      >
        <Box sx={{ minWidth: 0, position: 'relative', zIndex: 1 }}>
          <Typography
            variant="overline"
            sx={{
              color: '#2563eb',
              fontWeight: 900,
              letterSpacing: 1.2,
            }}
          >
            Wind turbine
          </Typography>

          <Typography
            variant="h4"
            sx={{
              mt: 0.25,
              color: '#0f172a',
              fontWeight: 900,
              overflowWrap: 'anywhere',
            }}
          >
            {formatValue(device.Device_Name)}
          </Typography>

          <Typography
            sx={{
              mt: 0.75,
              color: '#64748b',
              fontFamily: 'monospace',
              fontWeight: 700,
              overflowWrap: 'anywhere',
            }}
          >
            IMEI: {formatValue(device.IMEI)}
          </Typography>
        </Box>

        <Chip
          label={statusPresentation.label}
          sx={{
            position: 'relative',
            zIndex: 1,
            height: 34,
            color: statusPresentation.foreground,
            backgroundColor: statusPresentation.background,
            border: '1px solid',
            borderColor: statusPresentation.border,
            fontWeight: 900,
            '& .MuiChip-label': {
              px: 1.5,
            },
            '&::before': {
              content: '""',
              width: 9,
              height: 9,
              ml: 1.25,
              borderRadius: '50%',
              backgroundColor: statusPresentation.dot,
              boxShadow: `0 0 0 4px ${statusPresentation.dot}20`,
            },
          }}
        />
      </Box>

      <Divider />

      <Box
        sx={{
          p: {
            xs: 2.5,
            md: 3,
          },
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            lg: 'repeat(3, minmax(0, 1fr))',
          },
          gap: 2,
          backgroundColor: '#f8fafc',
        }}
      >
        <InformationItem
          label="IMEI"
          value={device.IMEI}
          accent="#2563eb"
          background="#eff6ff"
          monospace
        />

        <InformationItem
          label="Status"
          value={device.status}
          accent={statusPresentation.cardAccent}
          background={statusPresentation.cardBackground}
        />

        <InformationItem
          label="Region"
          value={device.Region}
          accent="#7c3aed"
          background="#f5f3ff"
        />

        <InformationItem
          label="Location"
          value={device.Site_Location}
          accent="#ea580c"
          background="#fff7ed"
        />

        <InformationItem
          label="Customer"
          value={device.Account_ID}
          accent="#0891b2"
          background="#ecfeff"
        />

        <InformationItem
          label="Parent ID"
          value={device.Parent_ID}
          accent="#db2777"
          background="#fdf2f8"
        />

        <InformationItem
          label="Database"
          value={device.db_name}
          accent="#4f46e5"
          background="#eef2ff"
          monospace
        />

        <InformationItem
          label="Coordinates"
          value={coordinates}
          accent={coordinates === '-' ? '#d97706' : '#0f766e'}
          background={coordinates === '-' ? '#fffbeb' : '#f0fdfa'}
          monospace
        />

        <InformationItem
          label="Wind speed"
          value={device.windspeed}
          accent="#0284c7"
          background="#f0f9ff"
          suffix="m/s"
        />

        <InformationItem
          label="Power"
          value={device.power}
          accent={
            Number(device.power) > 0
              ? '#16a34a'
              : '#dc2626'
          }
          background={
            Number(device.power) > 0
              ? '#f0fdf4'
              : '#fef2f2'
          }
          suffix="kW"
        />
      </Box>

      <Divider />

      <Box
        sx={{
          px: {
            xs: 2.5,
            md: 3,
          },
          py: 2,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 1,
          backgroundColor: '#ffffff',
        }}
      >
        <Chip
          label={`Wind: ${formatValue(device.windspeed)} m/s`}
          size="small"
          sx={{
            color: '#0369a1',
            backgroundColor: '#f0f9ff',
            border: '1px solid #bae6fd',
            fontWeight: 800,
          }}
        />

        <Chip
          label={`Power: ${formatValue(device.power)} kW`}
          size="small"
          sx={{
            color:
              Number(device.power) > 0
                ? '#15803d'
                : '#b91c1c',
            backgroundColor:
              Number(device.power) > 0
                ? '#f0fdf4'
                : '#fef2f2',
            border: '1px solid',
            borderColor:
              Number(device.power) > 0
                ? '#bbf7d0'
                : '#fecaca',
            fontWeight: 800,
          }}
        />

        <Chip
          label={`Database: ${formatValue(device.db_name)}`}
          size="small"
          sx={{
            color: '#4338ca',
            backgroundColor: '#eef2ff',
            border: '1px solid #c7d2fe',
            fontWeight: 800,
          }}
        />
      </Box>
    </Paper>
  )
}

export default DeviceInformationCard