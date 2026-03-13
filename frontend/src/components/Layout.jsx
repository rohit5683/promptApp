import { useEffect, useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import {
  HomeIcon,
  BookOpenIcon,
  FolderIcon,
  PlusCircleIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'
import { isAdminAuthenticated } from '../utils/adminAuth'

const baseNavItems = [
  { to: '/', label: 'Dashboard', icon: HomeIcon, exact: true },
  { to: '/library', label: 'Prompt Library', icon: BookOpenIcon },
  { to: '/collections', label: 'Collections', icon: FolderIcon },
]

export default function Layout() {
  const location = useLocation()
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    setIsAdmin(isAdminAuthenticated())
  }, [location.pathname])

  const navItems = isAdmin
    ? [...baseNavItems, { to: '/admin', label: 'Admin Studio', icon: ShieldCheckIcon }, { to: '/editor', label: 'New Prompt', icon: PlusCircleIcon }]
    : baseNavItems

  return (
    <div className="app-shell" style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside className="app-sidebar" style={{
        width: '240px',
        flexShrink: 0,
        background: 'rgba(17, 17, 24, 0.95)',
        borderRight: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 12px',
        position: 'fixed',
        top: 0,
        left: 0,
        bottom: 0,
        zIndex: 50,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 10px', marginBottom: '32px' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <SparklesIcon style={{ width: '20px', height: '20px', color: 'white' }} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '16px', color: '#e2e2f0', letterSpacing: '-0.3px' }}>PromptVault</div>
            <div style={{ fontSize: '10px', color: '#6b6b8a', marginTop: '-1px' }}>AI Prompt Library</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="app-nav" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ fontSize: '10px', fontWeight: 600, color: '#3d3d55', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0 10px', marginBottom: '8px' }}>Navigation</div>
          {navItems.map(({ to, label, icon: Icon, exact }) => (
            <NavLink
              key={to}
              to={to}
              end={exact}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            >
              <Icon style={{ width: '18px', height: '18px', flexShrink: 0 }} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div style={{
          padding: '14px',
          background: 'rgba(124, 58, 237, 0.08)',
          borderRadius: '12px',
          border: '1px solid rgba(124, 58, 237, 0.15)',
        }}>
          <div style={{ fontSize: '12px', color: '#8b5cf6', fontWeight: 600, marginBottom: '4px' }}>PromptVault</div>
          <div style={{ fontSize: '11px', color: '#525270' }}>Your AI prompt knowledge base</div>
        </div>
      </aside>

      {/* Main content */}
      <main className="app-main" style={{ flex: 1, marginLeft: '240px', minHeight: '100vh', padding: '0' }}>
        <Outlet />
      </main>
    </div>
  )
}
