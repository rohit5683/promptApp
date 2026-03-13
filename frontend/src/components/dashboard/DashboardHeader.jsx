import { Link } from 'react-router-dom'
import { PlusIcon } from '@heroicons/react/24/outline'
import { isAdminAuthenticated } from '../../utils/adminAuth'

export default function DashboardHeader() {
  const showAdmin = isAdminAuthenticated()

  return (
    <div className="page-hero">
      <div>
        <div className="hero-title">
          Welcome back, <span style={{ color: '#8b5cf6' }}>Creator</span>
        </div>
        <div className="hero-subtitle">
          Curate prompts that turn into visuals. Track performance, iterate fast, and keep your best ideas in one place.
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          {showAdmin ? (
            <Link to="/editor" className="btn-primary">
              <PlusIcon style={{ width: '18px', height: '18px' }} />
              Create New Prompt
            </Link>
          ) : (
            <Link to="/library" className="btn-primary">
              Explore Library
            </Link>
          )}
          {showAdmin && (
            <Link to="/admin" className="btn-secondary">
              Admin Studio
            </Link>
          )}
        </div>
      </div>
      <div className="hero-panel">
        <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '8px' }}>Today</div>
        <div style={{ fontSize: '20px', fontWeight: 700, color: '#e2e2f0', marginBottom: '12px' }}>
          Ship 1 great prompt
        </div>
        <div style={{ fontSize: '12px', color: '#6b7280', lineHeight: 1.6 }}>
          Add a clear title, a strong style line, and an example image. The preview tiles update instantly.
        </div>
      </div>
    </div>
  )
}
