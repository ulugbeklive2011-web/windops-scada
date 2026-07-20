import {
  AirOutlined,
  BoltOutlined,
  ElectricBoltOutlined,
  EnergySavingsLeafOutlined,
  SpeedOutlined,
  WindPowerOutlined,
} from '@mui/icons-material'
import { turbineDashboardData } from '../../data/turbines'
import { useDashboardStore } from '../../store/dashboardStore'

const turbines = [
  ['WTG-01', 'Online', '5.4', '226', '1280', '6352', '18.1', '31.0'],
  ['WTG-02', 'Online', '6.1', '224', '1450', '7021', '18.7', '31.3'],
  ['WTG-03', 'Online', '4.8', '223', '980', '5120', '17.4', '30.9'],
  ['WTG-04', 'Warning', '3.2', '221', '450', '2680', '14.2', '65.1'],
]

function DashboardPage() {
  const selectedTurbineId = useDashboardStore(
    (state) => state.selectedTurbineId,
  )

  const refreshCount = useDashboardStore(
    (state) => state.refreshCount,
  )

  const turbine =
    turbineDashboardData[selectedTurbineId] ??
    turbineDashboardData.all

  const kpis = [
    {
      label: 'WIND SPEED',
      value: turbine.windSpeed.toFixed(1),
      unit: 'm/s',
      footer: `Max: ${turbine.maxWindSpeed.toFixed(1)} m/s`,
      icon: <AirOutlined />,
    },
    {
      label: 'WIND DIRECTION',
      value: `${turbine.direction}°`,
      unit: turbine.directionLabel,
      footer: `Gust: ${turbine.gustSpeed.toFixed(1)} m/s`,
      icon: <SpeedOutlined />,
    },
    {
      label: 'ACTIVE POWER',
      value: turbine.activePower.toFixed(2),
      unit: 'MW',
      footer: `Max: ${turbine.maxPower.toFixed(2)} MW`,
      icon: <BoltOutlined />,
    },
    {
      label: 'ENERGY TODAY',
      value: turbine.energyToday.toFixed(2),
      unit: 'MWh',
      footer: `MTD: ${turbine.mtdEnergy.toFixed(2)} MWh`,
      icon: <ElectricBoltOutlined />,
    },
    {
      label: 'TURBINE STATUS',
      value:
        selectedTurbineId === 'all'
          ? `${turbine.onlineTurbines} / ${turbine.totalTurbines}`
          : turbine.statusLabel,
      unit:
        selectedTurbineId === 'all'
          ? 'Online'
          : turbine.id,
      footer: `Availability: ${turbine.availability.toFixed(1)}%`,
      icon: <WindPowerOutlined />,
    },
    {
      label: 'CAPACITY FACTOR',
      value: turbine.capacityFactor.toFixed(1),
      unit: '%',
      footer: `Availability: ${turbine.availability.toFixed(1)}%`,
      icon: <EnergySavingsLeafOutlined />,
    },
  ]

  const gaugeValues =
    selectedTurbineId === 'all'
      ? [
          ['ROTOR SPEED', '18.6', 'rpm'],
          ['GENERATOR SPEED', '1025', 'rpm'],
          ['PITCH ANGLE', '2.4', 'deg'],
          ['AMBIENT TEMP.', '31.2', '°C'],
          ['GEARBOX TEMP.', '64.8', '°C'],
          ['GRID FREQUENCY', '49.98', 'Hz'],
        ]
      : [
          ['ROTOR SPEED', selectedTurbineId === 'WTG-04' ? '14.2' : '18.4', 'rpm'],
          ['GENERATOR SPEED', selectedTurbineId === 'WTG-04' ? '824' : '1018', 'rpm'],
          ['PITCH ANGLE', selectedTurbineId === 'WTG-04' ? '4.8' : '2.6', 'deg'],
          ['AMBIENT TEMP.', selectedTurbineId === 'WTG-04' ? '30.8' : '31.1', '°C'],
          ['GEARBOX TEMP.', selectedTurbineId === 'WTG-04' ? '65.1' : '63.7', '°C'],
          ['GRID FREQUENCY', '49.98', 'Hz'],
        ]

  return (
    <div
      className="dashboard-page page-enter"
      key={`${selectedTurbineId}-${refreshCount}`}
    >
      <section className="kpi-grid">
        {kpis.map((kpi, index) => (
          <article
            className="kpi-card"
            key={kpi.label}
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <div className="kpi-icon">{kpi.icon}</div>

            <div className="kpi-content">
              <span className="kpi-label">{kpi.label}</span>

              <div className="kpi-value">
                <strong>{kpi.value}</strong>
                <span>{kpi.unit}</span>
              </div>

              <small>{kpi.footer}</small>
            </div>
          </article>
        ))}
      </section>

      <section className="dashboard-grid dashboard-grid-top">
        <article className="scada-panel panel-large">
          <div className="panel-header">
            <h3>WIND SPEED (m/s)</h3>

            <select defaultValue="24h">
              <option value="24h">24 Hours</option>
              <option value="7d">7 Days</option>
            </select>
          </div>

          <div className="mock-line-chart">
            <div className="chart-grid-lines" />
            <div className="chart-line chart-line-blue" />
            <div className="chart-line chart-line-green" />
          </div>
        </article>

        <article className="scada-panel wind-direction-panel">
          <div className="panel-header">
            <h3>WIND DIRECTION</h3>
          </div>

          <div className="compass">
            <span className="north">N</span>
            <span className="east">E</span>
            <span className="south">S</span>
            <span className="west">W</span>

            <div className="compass-inner">
              <strong>{turbine.direction}°</strong>
              <span>{turbine.directionLabel}</span>
            </div>

            <div
              className="compass-pointer"
              style={{
                transform: `rotate(${turbine.direction - 180}deg)`,
              }}
            />
          </div>
        </article>

        <article className="scada-panel panel-large">
          <div className="panel-header">
            <h3>POWER OUTPUT (MW)</h3>

            <select defaultValue="24h">
              <option value="24h">24 Hours</option>
            </select>
          </div>

          <div className="mock-line-chart">
            <div className="chart-grid-lines" />
            <div className="chart-line chart-line-power" />
          </div>
        </article>

        <article className="scada-panel turbine-status-panel">
          <div className="panel-header">
            <h3>TURBINE STATUS</h3>
          </div>

          <div className="status-content">
            <div className="donut-chart">
              <div className="donut-center">
                <strong>
                  {selectedTurbineId === 'all'
                    ? turbine.totalTurbines
                    : 1}
                </strong>
                <span>Total</span>
              </div>
            </div>

            <div className="status-legend">
              <div>
                <span className="legend-dot online" />
                {selectedTurbineId === 'all'
                  ? `${turbine.onlineTurbines} Online`
                  : turbine.statusLabel === 'Online'
                    ? '1 Online'
                    : '0 Online'}
              </div>

              <div>
                <span className="legend-dot warning" />
                {selectedTurbineId === 'all'
                  ? '1 Warning'
                  : turbine.statusLabel === 'Warning'
                    ? '1 Warning'
                    : '0 Warning'}
              </div>

              <div>
                <span className="legend-dot offline" />
                {selectedTurbineId === 'all'
                  ? '1 Offline'
                  : '0 Offline'}
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="gauge-grid">
        {gaugeValues.map(([title, value, unit]) => (
          <article className="scada-panel gauge-card" key={title}>
            <h3>{title}</h3>

            <div className="gauge">
              <div className="gauge-fill" />
              <div className="gauge-needle" />

              <div className="gauge-value">
                <strong>{value}</strong>
                <span>{unit}</span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="dashboard-grid dashboard-grid-bottom">
        <article className="scada-panel">
          <div className="panel-header">
            <h3>ENERGY GENERATION (MWh)</h3>

            <select defaultValue="daily">
              <option value="daily">Daily</option>
            </select>
          </div>

          <div className="bar-chart">
            {[64, 80, 61, 74, 38, 73, 51].map((height, index) => (
              <div className="bar-column" key={index}>
                <span
                  style={{
                    height: `${
                      selectedTurbineId === 'WTG-04'
                        ? Math.max(height - 25, 12)
                        : height
                    }%`,
                  }}
                />
                <small>{13 + index} Jul</small>
              </div>
            ))}
          </div>
        </article>

        <article className="scada-panel">
          <div className="panel-header">
            <h3>POWER CURVE</h3>
          </div>

          <div className="power-curve">
            {Array.from({ length: 22 }).map((_, index) => (
              <span
                key={index}
                style={{
                  left: `${index * 4.3}%`,
                  bottom: `${Math.min(
                    14 + index * index * 0.7,
                    selectedTurbineId === 'WTG-04' ? 55 : 78,
                  )}%`,
                }}
              />
            ))}
          </div>
        </article>

        <article className="scada-panel availability-panel">
          <div className="panel-header">
            <h3>TURBINE AVAILABILITY (%)</h3>
          </div>

          <div className="status-content">
            <div className="availability-donut">
              <div>
                <strong>{turbine.availability.toFixed(1)}%</strong>
                <span>Availability</span>
              </div>
            </div>

            <div className="status-legend">
              <div>
                <span className="legend-dot online" />
                {turbine.availability.toFixed(1)}% Available
              </div>

              <div>
                <span className="legend-dot planned" />
                4.9% Planned Down
              </div>

              <div>
                <span className="legend-dot warning" />
                1.8% Unplanned
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="scada-panel turbine-table-panel">
        <div className="panel-header">
          <h3>TURBINE OVERVIEW</h3>
        </div>

        <div className="table-scroll">
          <table className="turbine-table">
            <thead>
              <tr>
                <th>Turbine ID</th>
                <th>Status</th>
                <th>Wind Speed (m/s)</th>
                <th>Direction (°)</th>
                <th>Power (kW)</th>
                <th>Energy Today (kWh)</th>
                <th>Rotor Speed (rpm)</th>
                <th>Ambient Temp (°C)</th>
                <th>Last Update</th>
              </tr>
            </thead>

            <tbody>
              {turbines
                .filter(
                  (row) =>
                    selectedTurbineId === 'all' ||
                    row[0] === selectedTurbineId,
                )
                .map((row) => (
                  <tr key={row[0]}>
                    <td className="turbine-id">{row[0]}</td>

                    <td>
                      <span
                        className={`table-status ${
                          row[1] === 'Online'
                            ? 'is-online'
                            : 'is-warning'
                        }`}
                      >
                        {row[1]}
                      </span>
                    </td>

                    {row.slice(2).map((value, index) => (
                      <td key={`${row[0]}-${index}`}>{value}</td>
                    ))}

                    <td>
                      {new Date().toLocaleTimeString('en-GB')}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default DashboardPage