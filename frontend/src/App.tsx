import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import AgentsPage from './pages/AgentsPage'
import DashboardPage from './pages/DashboardPage'
import LibraryPage from './pages/LibraryPage'
import PlaceholderPage from './pages/PlaceholderPage'
import ProjectsPage from './pages/ProjectsPage'
import ResearchPage from './pages/ResearchPage'
import SettingsPage from './pages/SettingsPage'
import { navItems } from './data/navigation'

// Paths that have a real page. Everything else still uses the placeholder.
const builtPaths = new Set([
  '/',
  '/research',
  '/library',
  '/projects',
  '/agents',
  '/settings',
])

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="research" element={<ResearchPage />} />
        <Route path="library" element={<LibraryPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="agents" element={<AgentsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        {navItems
          .filter((item) => !builtPaths.has(item.path))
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