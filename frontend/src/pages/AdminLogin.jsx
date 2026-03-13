import { useNavigate } from 'react-router-dom'
import { ShieldCheckIcon, LockClosedIcon } from '@heroicons/react/24/outline'
import { setAdminAuthenticated } from '../utils/adminAuth'

export default function AdminLogin() {
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setAdminAuthenticated(true)
    navigate('/admin')
  }

  return (
    <div className="page-shell auth-shell">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo">
            <ShieldCheckIcon style={{ width: '22px', height: '22px', color: '#111827' }} />
          </div>
          <div>
            <div style={{ fontSize: '18px', fontWeight: 700, color: '#fff' }}>Admin Access</div>
            <div style={{ fontSize: '12px', color: '#9ca3af' }}>PromptVault Studio</div>
          </div>
        </div>

        <div style={{ marginTop: '18px' }}>
          <div style={{ fontSize: '22px', fontWeight: 800, color: '#fff', marginBottom: '6px' }}>
            Cinematic Control Room
          </div>
          <div style={{ fontSize: '13px', color: '#9ca3af', lineHeight: 1.6 }}>
            Manage prompts, images, and collections. This area is for administrators only.
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ marginTop: '22px', display: 'grid', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>Email</label>
            <input className="input-field" type="email" placeholder="admin@promptvault.ai" required />
          </div>
          <div>
            <label style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>Password</label>
            <input className="input-field" type="password" placeholder="••••••••" required />
          </div>
          <button className="btn-primary" type="submit">
            <LockClosedIcon style={{ width: '16px', height: '16px' }} />
            Enter Admin Studio
          </button>
        </form>

        <div className="auth-note">
          Demo mode: this is UI-only. Hook it to your auth provider when ready.
        </div>
      </div>

      <div className="auth-side">
        <div className="auth-side-inner">
          <div style={{ fontSize: '12px', color: '#9ca3af' }}>Security</div>
          <div style={{ fontSize: '20px', fontWeight: 700, color: '#fff', margin: '8px 0 12px' }}>
            Keep the catalog pristine
          </div>
          <div style={{ fontSize: '13px', color: '#9ca3af', lineHeight: 1.6 }}>
            Review prompt quality, attach final images, and maintain a clean archive for the team.
          </div>
        </div>
      </div>
    </div>
  )
}
