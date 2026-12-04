import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import PlaceholderPage from './pages/PlaceholderPage'
import { navItems } from './data/navigation'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        {navItems
          .filter((item) => item.path !== '/')
          .map((item) => (
            <Route
              key={item.path}
              path={item.path}
              element={
                <PlaceholderPage title={item.label} description={item.description} />
              }
            />
          ))}
        <Route
          path="*"
          element={
            <PlaceholderPage
              title="Page not found"
              description="That page doesn't exist. Use the sidebar to get back on track."
            />
          }
        />
      </Route>
    </Routes>
  )
}

export default App