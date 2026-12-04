import HeroBanner from '../components/dashboard/HeroBanner'
import { demoUser } from '../data/user'

function DashboardPage() {
  return (
    <div className="space-y-6">
      <HeroBanner userName={demoUser.name} />
      {/* Stats, activity chart, projects and assistant panel come in the next steps. */}
    </div>
  )
}

export default DashboardPage