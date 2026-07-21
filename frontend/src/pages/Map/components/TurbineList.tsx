import {
  LocationOnOutlined,
  OpenInNewOutlined,
  SearchOutlined,
  WindPowerOutlined,
} from '@mui/icons-material'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type {
  DeviceHealth,
  MapDevice,
} from '../../../types/map'
import './TurbineList.css'

interface TurbineListProps {
  devices: MapDevice[]
  onShowOnMap: (device: MapDevice) => void
}

const HEALTH_LABELS: Record<DeviceHealth, string> = {
  online: 'Online',
  offline: 'Offline',
  warning: 'Warning',
  fault: 'Fault',
  unknown: 'Unknown',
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

function TurbineList({
  devices,
  onShowOnMap,
}: TurbineListProps) {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] =
    useState<DeviceHealth | 'all'>('all')

  const filteredDevices = useMemo(() => {
    const query = search.trim().toLowerCase()

    return devices.filter((device) => {
      const matchesStatus =
        statusFilter === 'all' ||
        device.health === statusFilter

      if (!matchesStatus) {
        return false
      }

      if (!query) {
        return true
      }

      const searchableText = [
        device.deviceName,
        device.imei,
        device.region,
        device.siteLocation,
        device.rawStatus,
        device.health,
      ]
        .join(' ')
        .toLowerCase()

      return searchableText.includes(query)
    })
  }, [devices, search, statusFilter])

  return (
    <section className="turbine-list-panel">
      <div className="turbine-list-header">
        <div>
          <div className="turbine-list-title-row">
            <WindPowerOutlined />

            <h2>Mapped Turbines</h2>
          </div>

          <p>
            Showing {filteredDevices.length} of {devices.length}
            {' '}turbines with valid GPS coordinates
          </p>
        </div>

        <div className="turbine-list-controls">
          <label className="turbine-search">
            <SearchOutlined />

            <input
              type="search"
              value={search}
              placeholder="Search name, IMEI, region..."
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </label>

          <select
            className="turbine-status-filter"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(
                event.target.value as
                  | DeviceHealth
                  | 'all',
              )
            }
          >
            <option value="all">All statuses</option>
            <option value="online">Online</option>
            <option value="warning">Warning</option>
            <option value="fault">Fault</option>
            <option value="offline">Offline</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>
      </div>

      <div className="turbine-table-wrapper">
        <table className="turbine-table">
          <thead>
            <tr>
              <th>Turbine</th>
              <th>Status</th>
              <th>Region / Location</th>
              <th>Wind Speed</th>
              <th>Power</th>
              <th>Coordinates</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredDevices.map((device) => (
              <tr key={device.imei}>
                <td>
                  <div className="turbine-name-cell">
                    <div
                      className={`turbine-mini-icon turbine-mini-icon-${device.health}`}
                    >
                      <WindPowerOutlined />
                    </div>

                    <div>
                      <strong>
                        {device.deviceName ||
                          'Unnamed Turbine'}
                      </strong>

                      <span>{device.imei}</span>
                    </div>
                  </div>
                </td>

                <td>
                  <span
                    className={`turbine-status turbine-status-${device.health}`}
                  >
                    <span />
                    {HEALTH_LABELS[device.health]}
                  </span>
                </td>

                <td>
                  <div className="turbine-location-cell">
                    <strong>
                      {device.region || 'Unknown region'}
                    </strong>

                    <span>
                      {device.siteLocation ||
                        'Location unavailable'}
                    </span>
                  </div>
                </td>

                <td>
                  <strong>
                    {formatMetric(
                      device.windSpeed,
                      'm/s',
                    )}
                  </strong>
                </td>

                <td>
                  <strong>
                    {formatMetric(device.power, 'kW')}
                  </strong>
                </td>

                <td>
                  <span className="turbine-coordinates">
                    {device.latitude.toFixed(5)}
                    <br />
                    {device.longitude.toFixed(5)}
                  </span>
                </td>

                <td>
                  <div className="turbine-actions">
                    <button
                      type="button"
                      className="turbine-map-button"
                      title="Show turbine on map"
                      onClick={() => onShowOnMap(device)}
                    >
                      <LocationOnOutlined />
                      Show on Map
                    </button>

                    <button
                      type="button"
                      className="turbine-details-button"
                      title="Open device details"
                      onClick={() =>
                        navigate(
                          `/devices/${device.imei}`,
                        )
                      }
                    >
                      <OpenInNewOutlined />
                      Details
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredDevices.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="turbine-empty-state"
                >
                  No turbines matched your search.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default TurbineList