import {
  AnalyticsOutlined,
  MapOutlined,
  AssessmentOutlined,
  BoltOutlined,
  DashboardOutlined,
  EventNoteOutlined,
  InsightsOutlined,
  LogoutOutlined,
  NotificationsActiveOutlined,
  SettingsOutlined,
  ShowChartOutlined,
  SpeedOutlined,
  StorageOutlined,
  TimelineOutlined,
  WindPowerOutlined,
} from '@mui/icons-material'
import { NavLink } from 'react-router-dom'

const navigation = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: <DashboardOutlined />,
  },
  {
  label: 'Wind Farm Map',
  path: '/map',
  icon: <MapOutlined />,
  },
  {
    label: 'Turbine Overview',
    path: '/turbines',
    icon: <WindPowerOutlined />,
  },
  {
    label: 'Live Data',
    path: '/live-data',
    icon: <TimelineOutlined />,
  },
  {
    label: 'Trends',
    path: '/trends',
    icon: <ShowChartOutlined />,
  },
  {
    label: 'Alerts',
    path: '/alarms',
    icon: <NotificationsActiveOutlined />,
    badge: 2,
  },
  {
    label: 'Events',
    path: '/events',
    icon: <EventNoteOutlined />,
  },
  {
    label: 'Reports',
    path: '/reports',
    icon: <AssessmentOutlined />,
  },
  {
    label: 'Forecasting',
    path: '/forecasting',
    icon: <InsightsOutlined />,
  },
  {
    label: 'Energy Analytics',
    path: '/energy-analytics',
    icon: <AnalyticsOutlined />,
  },
  {
    label: 'Availability',
    path: '/availability',
    icon: <SpeedOutlined />,
  },
  {
    label: 'Devices',
    path: '/devices',
    icon: <StorageOutlined />,
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: <SettingsOutlined />,
  },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <WindPowerOutlined />
        </div>

        <div>
          <div className="brand-title">VERSATILE</div>
          <div className="brand-subtitle">AUTOMATION</div>
        </div>
      </div>

      <div className="sidebar-caption">WIND SCADA DASHBOARD</div>

      <nav className="sidebar-navigation">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            <span>{item.label}</span>

            {item.badge ? (
              <span className="sidebar-badge">{item.badge}</span>
            ) : null}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="farm-selector">
          <div className="farm-selector-label">SELECT WIND FARM</div>

          <select defaultValue="all">
            <option value="all">All Wind Farms</option>
            <option value="north">North Wind Farm</option>
            <option value="south">South Wind Farm</option>
          </select>
        </div>

        <div className="weather-card">
          <div className="weather-card-header">
            <BoltOutlined />

            <div>
              <span>WEATHER</span>
              <strong>31.2 °C</strong>
            </div>
          </div>

          <div className="weather-condition">Partly Cloudy</div>

          <div className="weather-row">
            <span>Wind Speed</span>
            <strong>5.6 m/s</strong>
          </div>

          <div className="weather-row">
            <span>Direction</span>
            <strong>SW (225°)</strong>
          </div>

          <div className="weather-row">
            <span>Humidity</span>
            <strong>62%</strong>
          </div>

          <div className="weather-row">
            <span>Pressure</span>
            <strong>1006 hPa</strong>
          </div>
        </div>

        <button className="logout-button" type="button">
          <LogoutOutlined />
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar