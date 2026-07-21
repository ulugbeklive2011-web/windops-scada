import { useEffect, useState } from 'react'
import {
  Alert,
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import DeviceTable from '../../components/devices/DeviceTable'
import { useDevices } from '../../hooks/useDevices'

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

  const devicesQuery = useDevices({
    page,
    limit,
    search,
  })

  const devices = devicesQuery.data?.data ?? []
  const pagination = devicesQuery.data?.pagination

  return (
    <Box
      className="page-enter"
      sx={{
        display: 'grid',
        gap: 2.5,
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{
          justifyContent: 'space-between',
          alignItems: {
            xs: 'stretch',
            md: 'center',
          },
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
            }}
          >
            Devices
          </Typography>

          <Typography color="text.secondary">
            Real device data loaded from the WindOps MySQL database.
          </Typography>
        </Box>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
        >
          <TextField
            size="small"
            label="Search devices"
            placeholder="IMEI, name, region or location"
            value={searchInput}
            onChange={(event) => {
              setSearchInput(event.target.value)
            }}
            sx={{
              minWidth: {
                sm: 320,
              },

              '& .MuiOutlinedInput-root': {
                color: '#ffffff',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',

                '& fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.35)',
                },

                '&:hover fieldset': {
                  borderColor: '#42a5f5',
                },

                '&.Mui-focused fieldset': {
                  borderColor: '#42a5f5',
                },
              },

              '& .MuiInputLabel-root': {
                color: 'rgba(255, 255, 255, 0.75)',
              },

              '& input::placeholder': {
                color: 'rgba(255, 255, 255, 0.6)',
                opacity: 1,
              },
            }}
          />

          <FormControl
            size="small"
            sx={{
              minWidth: 120,
            }}
          >
            <InputLabel id="device-limit-label">
              Rows
            </InputLabel>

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

      <DeviceTable
        devices={devices}
        isLoading={devicesQuery.isLoading}
        isError={devicesQuery.isError}
      />

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography
          color="text.secondary"
          variant="body2"
        >
          {pagination
            ? `${pagination.total} devices total`
            : 'Loading device count...'}
        </Typography>

        <Pagination
  page={page}
  count={Math.max(pagination?.totalPages ?? 1, 1)}
  onChange={(_event, nextPage) => {
    setPage(nextPage)
  }}
  disabled={devicesQuery.isLoading}
  color="primary"
  sx={{
    '& .MuiPaginationItem-root': {
      color: '#fff',
      fontWeight: 600,
    },
    '& .Mui-selected': {
      color: '#fff',
      backgroundColor: '#1976d2',
    },
  }}
/>
      </Stack>
    </Box>
  )
}

export default DevicesPage
