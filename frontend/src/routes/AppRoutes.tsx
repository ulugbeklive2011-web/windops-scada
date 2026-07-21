import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout/MainLayout'
import DashboardPage from '../pages/Dashboard/DashboardPage'
import TurbineOverviewPage from '../pages/TurbineOverview/TurbineOverviewPage'
import LiveDataPage from '../pages/LiveData/LiveDataPage'
import TrendsPage from '../pages/Trends/TrendsPage'
import AlarmsPage from '../pages/Alarms/AlarmsPage'
import EventsPage from '../pages/Events/EventsPage'
import ReportsPage from '../pages/Reports/ReportsPage'
import ForecastingPage from '../pages/Forecasting/ForecastingPage'
import EnergyAnalyticsPage from '../pages/EnergyAnalytics/EnergyAnalyticsPage'
import AvailabilityPage from '../pages/Availability/AvailabilityPage'
import SettingsPage from '../pages/Settings/SettingsPage'
import DevicesPage from '../pages/Devices/DevicesPage'
import DeviceDetailsPage from '../pages/DeviceDetails/DeviceDetailsPage'
import MapPage from '../pages/Map/MapPage'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/turbines" element={<TurbineOverviewPage />} />
          <Route path="/map" element={<MapPage />} />

          <Route path="/devices" element={<DevicesPage />} />
          <Route
            path="/devices/:imei"
            element={<DeviceDetailsPage />}
          />

          <Route path="/live-data" element={<LiveDataPage />} />
          <Route path="/trends" element={<TrendsPage />} />
          <Route path="/alarms" element={<AlarmsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/forecasting" element={<ForecastingPage />} />

          <Route
            path="/energy-analytics"
            element={<EnergyAnalyticsPage />}
          />

          <Route
            path="/availability"
            element={<AvailabilityPage />}
          />

          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes