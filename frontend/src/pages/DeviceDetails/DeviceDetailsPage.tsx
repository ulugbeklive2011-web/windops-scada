import ArrowBackOutlined from '@mui/icons-material/ArrowBackOutlined'
import RefreshOutlined from '@mui/icons-material/RefreshOutlined'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Typography,
} from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import DeviceInformationCard from '../../components/device-details/DeviceInformationCard'
import { useDeviceDetails } from '../../hooks/useDeviceDetails'

function DeviceDetailsPage() {
  const navigate = useNavigate()
  const { imei } = useParams<{ imei: string }>()

  const deviceQuery = useDeviceDetails(imei)

  return (
    <Box
      className="page-enter"
      sx={{
        display: 'grid',
        gap: 2.5,
      }}
    >
      <Box
        sx={{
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
          gap: 2,
        }}
      >
        <Box>
          <Button
            startIcon={<ArrowBackOutlined />}
            onClick={() => navigate('/devices')}
            sx={{ mb: 1 }}
          >
            Back to devices
          </Button>

          <Typography variant="h4" sx={{ fontWeight: 800 }}>
            Device Details
          </Typography>

          <Typography color="text.secondary">
            Database information and current device values.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshOutlined />}
          onClick={() => {
            void deviceQuery.refetch()
          }}
          disabled={deviceQuery.isFetching}
        >
          Refresh
        </Button>
      </Box>

      {deviceQuery.isLoading ? (
        <Paper
          sx={{
            minHeight: 420,
            display: 'grid',
            placeItems: 'center',
            borderRadius: 2,
          }}
        >
          <CircularProgress />
        </Paper>
      ) : null}

      {deviceQuery.isError ? (
        <Alert severity="error">
          Device information could not be loaded. The device may not
          exist or the backend may be unavailable.
        </Alert>
      ) : null}

      {deviceQuery.data?.data ? (
        <DeviceInformationCard
          device={deviceQuery.data.data}
        />
      ) : null}
    </Box>
  )
}

export default DeviceDetailsPage