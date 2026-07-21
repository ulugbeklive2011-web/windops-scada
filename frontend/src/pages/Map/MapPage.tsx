import {
  ErrorOutlined,
  LocationOffOutlined,
  MapOutlined,
  RefreshOutlined,
  SensorsOutlined,
  WarningAmberOutlined,
} from '@mui/icons-material'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Typography,
} from '@mui/material'
import L from 'leaflet'
import { useEffect, useMemo, useState } from 'react'
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from 'react-leaflet'
import MarkerClusterGroup from 'react-leaflet-cluster'
import { useNavigate } from 'react-router-dom'
import { useMapDevices } from '../../hooks/useMapDevices'
import type {
  DeviceHealth,
  MapDevice,
} from '../../types/map'
import TurbineList from './components/TurbineList'
import 'leaflet/dist/leaflet.css'
import './MapPage.css'

const HEALTH_LABELS: Record<DeviceHealth, string> = {
  online: 'Online',
  offline: 'Offline',
  warning: 'Warning',
  fault: 'Fault',
  unknown: 'Unknown',
}

const HEALTH_COLORS: Record<DeviceHealth, string> = {
  online: '#22c55e',
  offline: '#64748b',
  warning: '#f59e0b',
  fault: '#ef4444',
  unknown: '#94a3b8',
}

function isValidCoordinate(device: MapDevice): boolean {
  return (
    Number.isFinite(device.latitude) &&
    Number.isFinite(device.longitude) &&
    device.latitude >= -90 &&
    device.latitude <= 90 &&
    device.longitude >= -180 &&
    device.longitude <= 180
  )
}

function createTurbineIcon(
  device: MapDevice,
  isSelected: boolean,
) {
  const color = HEALTH_COLORS[device.health]

  const animationClass =
    device.health === 'online'
      ? 'wind-turbine-rotor-active'
      : ''

  const selectedClass = isSelected
    ? 'wind-turbine-selected'
    : ''

  return L.divIcon({
    className: 'wind-turbine-marker-wrapper',
    iconSize: [56, 76],
    iconAnchor: [28, 67],
    popupAnchor: [0, -65],
    html: `
      <div
        class="
          wind-turbine-marker
          wind-turbine-${device.health}
          ${selectedClass}
        "
        style="--turbine-color: ${color}"
      >
        <div class="wind-turbine-glow"></div>

        <svg
          class="wind-turbine-svg"
          viewBox="0 0 64 88"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <ellipse
            class="wind-turbine-base-shadow"
            cx="32"
            cy="78"
            rx="18"
            ry="5"
          />

          <ellipse
            class="wind-turbine-base-ring"
            cx="32"
            cy="76"
            rx="15"
            ry="4"
          />

          <path
            class="wind-turbine-tower"
            d="M29 72 L31 29 L33 29 L36 72 Z"
          />

          <circle
            class="wind-turbine-hub-background"
            cx="32"
            cy="27"
            r="5"
          />

          <g
            class="wind-turbine-rotor ${animationClass}"
            transform-origin="32px 27px"
          >
            <path
              class="wind-turbine-blade"
              d="M32 25 C29 15 29 4 32 1 C35 9 35 17 33 25 Z"
            />

            <path
              class="wind-turbine-blade"
              d="M34 28 C44 29 54 34 56 38 C47 38 39 34 33 30 Z"
            />

            <path
              class="wind-turbine-blade"
              d="M30 29 C24 38 15 44 11 43 C15 34 22 28 30 26 Z"
            />
          </g>

          <circle
            class="wind-turbine-hub"
            cx="32"
            cy="27"
            r="3.7"
          />
        </svg>

        <div class="wind-turbine-status-dot"></div>
      </div>
    `,
  })
}

function AutoFitTurbines({
  devices,
  disabled,
}: {
  devices: MapDevice[]
  disabled: boolean
}) {
  const map = useMap()

  useEffect(() => {
    if (disabled || devices.length === 0) {
      return
    }

    const coordinates = devices.map(
      (device) =>
        [
          device.latitude,
          device.longitude,
        ] as [number, number],
    )

    if (coordinates.length === 1) {
      map.setView(coordinates[0], 14, {
        animate: true,
      })

      return
    }

    const bounds = L.latLngBounds(coordinates)

    map.fitBounds(bounds, {
      padding: [70, 70],
      maxZoom: 14,
      animate: true,
      duration: 1,
    })
  }, [devices, disabled, map])

  return null
}

function FocusSelectedTurbine({
  device,
}: {
  device: MapDevice | null
}) {
  const map = useMap()

  useEffect(() => {
    if (!device) {
      return
    }

    map.flyTo(
      [device.latitude, device.longitude],
      16,
      {
        animate: true,
        duration: 1.4,
      },
    )
  }, [device, map])

  return null
}

function formatMetric(
  value: number | null,
  unit: string,
): string {
  if (value === null || !Number.isFinite(value)) {
    return '—'
  }

  return `${value.toFixed(1)} ${unit}`
}

function MapPopup({
  device,
}: {
  device: MapDevice
}) {
  const navigate = useNavigate()

  return (
    <div className="windops-map-popup">
      <div className="windops-map-popup-top">
        <div>
          <div className="windops-map-popup-name">
            {device.deviceName || 'Unnamed Turbine'}
          </div>

          <div className="windops-map-popup-imei">
            IMEI: {device.imei}
          </div>
        </div>

        <span
          className="windops-map-popup-status"
          style={{
            backgroundColor:
              HEALTH_COLORS[device.health],
          }}
        >
          {HEALTH_LABELS[device.health]}
        </span>
      </div>

      <div className="windops-map-popup-location">
        <MapOutlined fontSize="small" />

        <span>
          {device.siteLocation ||
            device.region ||
            'Location unavailable'}
        </span>
      </div>

      <div className="windops-map-popup-metrics">
        <div>
          <span>Power</span>
          <strong>
            {formatMetric(device.power, 'kW')}
          </strong>
        </div>

        <div>
          <span>Wind Speed</span>
          <strong>
            {formatMetric(device.windSpeed, 'm/s')}
          </strong>
        </div>

        <div>
          <span>Region</span>
          <strong>{device.region || '—'}</strong>
        </div>

        <div>
          <span>Status</span>
          <strong>
            {device.rawStatus || 'Unknown'}
          </strong>
        </div>
      </div>

      <div className="windops-map-popup-coordinates">
        {device.latitude.toFixed(5)},{' '}
        {device.longitude.toFixed(5)}
      </div>

      <button
        type="button"
        className="windops-map-popup-button"
        onClick={() =>
          navigate(`/devices/${device.imei}`)
        }
      >
        View Turbine Details
      </button>
    </div>
  )
}

function SummaryCard({
  label,
  value,
  icon,
  className,
}: {
  label: string
  value: number
  icon: React.ReactNode
  className: string
}) {
  return (
    <Card className="map-summary-card">
      <CardContent>
        <Box className="map-summary-card-row">
          <Box>
            <Typography className="map-summary-label">
              {label}
            </Typography>

            <Typography className="map-summary-value">
              {value}
            </Typography>
          </Box>

          <Box
            className={`map-summary-icon ${className}`}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

function MapPage() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useMapDevices()

  const [selectedDevice, setSelectedDevice] =
    useState<MapDevice | null>(null)

  const validDevices = useMemo(() => {
    return (data?.data ?? []).filter(
      isValidCoordinate,
    )
  }, [data])

  function handleShowOnMap(device: MapDevice) {
    setSelectedDevice(device)

    window.setTimeout(() => {
      document
        .querySelector('.map-panel')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
    }, 50)
  }

  function handleResetMap() {
    setSelectedDevice(null)
  }

  if (isLoading) {
    return (
      <Box className="map-state-container">
        <CircularProgress size={44} />

        <Typography variant="h6">
          Loading wind farm map
        </Typography>

        <Typography color="text.secondary">
          Retrieving turbine coordinates and status...
        </Typography>
      </Box>
    )
  }

  if (isError) {
    const message =
      error instanceof Error
        ? error.message
        : 'Unable to load map data.'

    return (
      <Box className="map-state-container">
        <Alert
          severity="error"
          icon={<ErrorOutlined />}
          className="map-error-alert"
        >
          {message}
        </Alert>

        <Button
          variant="contained"
          startIcon={<RefreshOutlined />}
          onClick={() => void refetch()}
        >
          Try Again
        </Button>
      </Box>
    )
  }

  if (!data) {
    return null
  }

  const summary = data.summary

  return (
    <Box className="map-page">
      <Box className="map-page-header">
        <Box className="map-page-heading-group">
          <Box className="map-page-title-icon">
            <MapOutlined />
          </Box>

          <Box>
            <Typography
              variant="h4"
              className="map-page-title"
            >
              Wind Farm Map
            </Typography>

            <Typography className="map-page-subtitle">
              Live geographic monitoring of wind turbines
            </Typography>
          </Box>
        </Box>

        <Box className="map-header-actions">
          {selectedDevice ? (
            <Button
              variant="outlined"
              onClick={handleResetMap}
            >
              Show All Turbines
            </Button>
          ) : null}

          <Button
            variant="outlined"
            className="map-refresh-button"
            startIcon={
              isFetching
                ? <CircularProgress size={16} />
                : <RefreshOutlined />
            }
            disabled={isFetching}
            onClick={() => void refetch()}
          >
            Refresh
          </Button>
        </Box>
      </Box>

      <Box className="map-summary-grid">
        <SummaryCard
          label="Total Devices"
          value={summary.totalDevices}
          icon={<SensorsOutlined />}
          className="map-summary-icon-blue"
        />

        <SummaryCard
          label="Mapped Turbines"
          value={summary.mappedDevices}
          icon={<MapOutlined />}
          className="map-summary-icon-green"
        />

        <SummaryCard
          label="Missing GPS"
          value={summary.unmappedDevices}
          icon={<LocationOffOutlined />}
          className="map-summary-icon-gray"
        />

        <SummaryCard
          label="Active Issues"
          value={summary.warning + summary.fault}
          icon={<WarningAmberOutlined />}
          className="map-summary-icon-red"
        />
      </Box>

      <Card className="map-panel">
        <Box className="map-toolbar">
          <Box>
            <Typography
              variant="h6"
              className="map-toolbar-title"
            >
              Turbine Locations
            </Typography>

            <Typography className="map-toolbar-description">
              {selectedDevice
                ? `Focused on ${
                    selectedDevice.deviceName ||
                    selectedDevice.imei
                  }`
                : `Showing ${validDevices.length} turbines with valid GPS`}
            </Typography>
          </Box>

          <Box className="map-legend">
            {(
              Object.keys(
                HEALTH_LABELS,
              ) as DeviceHealth[]
            ).map((health) => (
              <Chip
                key={health}
                size="small"
                variant="outlined"
                className="map-legend-chip"
                label={`${HEALTH_LABELS[health]}: ${summary[health]}`}
                icon={
                  <span
                    className="map-legend-dot"
                    style={{
                      backgroundColor:
                        HEALTH_COLORS[health],
                    }}
                  />
                }
              />
            ))}
          </Box>
        </Box>

        <Box className="map-container-wrapper">
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            minZoom={3}
            maxZoom={18}
            scrollWheelZoom
            zoomControl
            className="windops-leaflet-map"
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <AutoFitTurbines
              devices={validDevices}
              disabled={selectedDevice !== null}
            />

            <FocusSelectedTurbine
              device={selectedDevice}
            />

            <MarkerClusterGroup
              chunkedLoading
              showCoverageOnHover={false}
              spiderfyOnMaxZoom
              maxClusterRadius={42}
            >
              {validDevices.map((device) => (
                <Marker
                  key={device.imei}
                  position={[
                    device.latitude,
                    device.longitude,
                  ]}
                  icon={createTurbineIcon(
                    device,
                    selectedDevice?.imei ===
                      device.imei,
                  )}
                  eventHandlers={{
                    click: () => {
                      setSelectedDevice(device)
                    },
                  }}
                >
                  <Popup
                    minWidth={320}
                    maxWidth={340}
                    closeButton
                  >
                    <MapPopup device={device} />
                  </Popup>
                </Marker>
              ))}
            </MarkerClusterGroup>
          </MapContainer>

          <Box className="map-floating-status">
            <div>
              <span
                className="map-floating-status-dot"
                style={{
                  backgroundColor:
                    HEALTH_COLORS.online,
                }}
              />

              {selectedDevice
                ? 'Selected turbine'
                : 'Active turbines rotate'}
            </div>

            <strong>
              {selectedDevice
                ? selectedDevice.deviceName ||
                  selectedDevice.imei
                : `${summary.online} online`}
            </strong>
          </Box>
        </Box>
      </Card>

      <TurbineList
        devices={validDevices}
        onShowOnMap={handleShowOnMap}
      />
    </Box>
  )
}

export default MapPage