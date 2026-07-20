import {
  CalendarMonthOutlined,
  FullscreenOutlined,
  RefreshOutlined,
  SettingsOutlined,
  WatchLaterOutlined,
} from '@mui/icons-material'
import { useState } from 'react'
import { useDashboardStore } from '../../store/dashboardStore'

function Header() {
  const {
    selectedTurbineId,
    lastUpdated,
    setSelectedTurbineId,
    refreshDashboard,
  } = useDashboardStore()

  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    refreshDashboard()

    window.setTimeout(() => {
      setIsRefreshing(false)
    }, 700)
  }

  const formattedDate = lastUpdated.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  const formattedTime = lastUpdated.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <header className="top-header">
      <div>
        <h1>WIND PARAMETER – REALTIME DASHBOARD</h1>

        <div className="header-status">
          <span className="live-dot" />
          <strong>LIVE</strong>
          <span>Real-time Monitoring of Wind Turbine Parameters</span>
        </div>
      </div>

      <div className="header-actions">
        <div className="header-meta">
          <CalendarMonthOutlined />
          <span>{formattedDate}</span>
        </div>

        <div className="header-meta">
          <WatchLaterOutlined />
          <span>{formattedTime}</span>
        </div>

        <button
          className={`header-text-button ${
            isRefreshing ? 'is-refreshing' : ''
          }`}
          type="button"
          onClick={handleRefresh}
        >
          <RefreshOutlined />
          {isRefreshing ? 'Refreshing...' : 'Refresh'}
        </button>

        <select
          className="header-select"
          value={selectedTurbineId}
          onChange={(event) =>
            setSelectedTurbineId(event.target.value)
          }
        >
          <option value="all">All Turbines</option>
          <option value="WTG-01">WTG-01</option>
          <option value="WTG-02">WTG-02</option>
          <option value="WTG-03">WTG-03</option>
          <option value="WTG-04">WTG-04</option>
        </select>

        <button className="icon-button" type="button" aria-label="Fullscreen">
          <FullscreenOutlined />
        </button>

        <button className="icon-button" type="button" aria-label="Settings">
          <SettingsOutlined />
        </button>
      </div>
    </header>
  )
}

export default Header