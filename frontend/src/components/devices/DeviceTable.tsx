import {
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import type { Device } from '../../types/device'
import DeviceStatusChip from './DeviceStatusChip'

interface DeviceTableProps {
  devices: Device[]
  isLoading: boolean
  isError: boolean
}

function formatValue(
  value: string | number | null | undefined,
): string {
  if (value === null || value === undefined || value === '') {
    return '—'
  }

  return String(value)
}

function DeviceTable({
  devices,
  isLoading,
  isError,
}: DeviceTableProps) {
  const navigate = useNavigate()

  return (
    <Paper
      sx={{
        overflow: 'hidden',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
      }}
    >
      {isLoading ? (
        <Box
          sx={{
            minHeight: 360,
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer
          sx={{
            height: 'calc(100vh - 285px)',
            minHeight: 360,
            overflowY: 'auto',
            overflowX: 'auto',

            '&::-webkit-scrollbar': {
              width: 10,
              height: 10,
            },

            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#2f7fd3',
              borderRadius: 8,
            },

            '&::-webkit-scrollbar-track': {
              backgroundColor: '#102238',
            },
          }}
        >
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{
                    minWidth: 190,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Device
                </TableCell>

                <TableCell
                  sx={{
                    minWidth: 150,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  IMEI
                </TableCell>

                <TableCell
                  sx={{
                    minWidth: 160,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Status
                </TableCell>

                <TableCell
                  sx={{
                    minWidth: 110,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Account
                </TableCell>

                <TableCell
                  sx={{
                    minWidth: 130,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Region
                </TableCell>

                <TableCell
                  sx={{
                    minWidth: 190,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Location
                </TableCell>

                <TableCell
                  align="right"
                  sx={{
                    minWidth: 120,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Wind speed
                </TableCell>

                <TableCell
                  align="right"
                  sx={{
                    minWidth: 100,
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Power
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {devices.map((device) => (
                <TableRow
                  hover
                  key={String(device.IMEI)}
                  onClick={() => {
                    navigate(
                      `/devices/${encodeURIComponent(
                        String(device.IMEI),
                      )}`,
                    )
                  }}
                  sx={{
                    cursor: 'pointer',
                    '&:last-child td': {
                      borderBottom: 0,
                    },
                  }}
                >
                  <TableCell
                    sx={{
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {device.Device_Name || 'Unnamed device'}
                  </TableCell>

                  <TableCell
                    sx={{
                      fontFamily: 'monospace',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {device.IMEI}
                  </TableCell>

                  <TableCell>
                    <DeviceStatusChip
                      status={device.status}
                      showRawStatus
                    />
                  </TableCell>

                  <TableCell>
                    {formatValue(device.Account_ID)}
                  </TableCell>

                  <TableCell>
                    {formatValue(device.Region)}
                  </TableCell>

                  <TableCell>
                    {formatValue(device.Site_Location)}
                  </TableCell>

                  <TableCell align="right">
                    {formatValue(device.windspeed)}
                  </TableCell>

                  <TableCell align="right">
                    {formatValue(device.power)}
                  </TableCell>
                </TableRow>
              ))}

              {!devices.length && !isError && (
                <TableRow>
                  <TableCell colSpan={8}>
                    <Box
                      sx={{
                        minHeight: 260,
                        display: 'grid',
                        placeItems: 'center',
                        textAlign: 'center',
                      }}
                    >
                      <Box>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 700 }}
                        >
                          No devices found
                        </Typography>

                        <Typography color="text.secondary">
                          Try changing the search query or filters.
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  )
}

export default DeviceTable