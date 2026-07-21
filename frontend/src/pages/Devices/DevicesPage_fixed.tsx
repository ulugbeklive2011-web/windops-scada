import { useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Pagination,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import { useDevices } from '../../hooks/useDevices'
import type { Device } from '../../types/device'

function isDeviceOnline(status: Device['status']): boolean {
  const normalized = String(status ?? '').trim().toLowerCase()

  return (
    normalized === '1' ||
    normalized === 'online' ||
    normalized === 'active' ||
    normalized === 'true'
  )
}

function DevicesPage() {
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(20)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPage(1)
      setSearch(searchInput.trim())
    }, 400)

    return () => window.clearTimeout(timer)
  }, [searchInput])

  const devicesQuery = useDevices({ page, limit, search })
  const devices = devicesQuery.data?.data ?? []
  const pagination = devicesQuery.data?.pagination

  return (
    <Box className="page-enter" sx={{ display: 'grid', gap: 2.5 }}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', md: 'center' },
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Devices
          </Typography>

          <Typography color="text.secondary">
            Real device data loaded from the WindOps MySQL database.
          </Typography>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <TextField
            size="small"
            label="Search devices"
            placeholder="IMEI, name, region or location"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            sx={{ minWidth: { sm: 300 } }}
          />

          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel id="device-limit-label">Rows</InputLabel>

            <Select
              labelId="device-limit-label"
              label="Rows"
              value={limit}
              onChange={(event) => {
                setLimit(Number(event.target.value))
                setPage(1)
              }}
            >
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={20}>20</MenuItem>
              <MenuItem value={50}>50</MenuItem>
              <MenuItem value={100}>100</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Stack>

      {devicesQuery.isError && (
        <Alert severity="error">
          Devices could not be loaded. Make sure the backend is running on port
          5000.
        </Alert>
      )}

      <Paper sx={{ overflow: 'hidden' }}>
        {devicesQuery.isLoading ? (
          <Box
            sx={{
              minHeight: 320,
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Device</TableCell>
                  <TableCell>IMEI</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Account</TableCell>
                  <TableCell>Region</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell align="right">Wind speed</TableCell>
                  <TableCell align="right">Power</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {devices.map((device) => {
                  const online = isDeviceOnline(device.status)

                  return (
                    <TableRow hover key={device.IMEI}>
                      <TableCell sx={{ fontWeight: 700 }}>
                        {device.Device_Name || 'Unnamed device'}
                      </TableCell>

                      <TableCell>{device.IMEI}</TableCell>

                      <TableCell>
                        <Chip
                          size="small"
                          label={online ? 'Online' : 'Offline'}
                          color={online ? 'success' : 'default'}
                          variant={online ? 'filled' : 'outlined'}
                        />
                      </TableCell>

                      <TableCell>{device.Account_ID ?? '—'}</TableCell>
                      <TableCell>{device.Region || '—'}</TableCell>
                      <TableCell>{device.Site_Location || '—'}</TableCell>
                      <TableCell align="right">
                        {device.windspeed ?? '—'}
                      </TableCell>
                      <TableCell align="right">
                        {device.power ?? '—'}
                      </TableCell>
                    </TableRow>
                  )
                })}

                {!devices.length && !devicesQuery.isError && (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 8 }}>
                      No devices found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography color="text.secondary" variant="body2">
          {pagination
            ? `${pagination.total} devices total`
            : 'Loading device count...'}
        </Typography>

        <Pagination
          page={page}
          count={Math.max(pagination?.totalPages ?? 1, 1)}
          onChange={(_event, nextPage) => setPage(nextPage)}
          disabled={devicesQuery.isLoading}
          color="primary"
        />
      </Stack>
    </Box>
  )
}

export default DevicesPage
