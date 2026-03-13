import { PlusIcon } from '@heroicons/react/24/outline'

export default function AdminHeader({ rightAction = null }) {
  return (
    <header style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '32px', gap: '16px' }}>
      <div>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#fff', marginBottom: '6px' }}>
          Admin Studio
        </h1>
        <p style={{ color: '#6b7280', fontSize: '14px' }}>
          Create prompts, attach real images, and manage your catalog.
        </p>
      </div>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <button className="btn-primary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <PlusIcon style={{ width: '18px', height: '18px' }} />
          New Prompt
        </button>
        {rightAction}
      </div>
    </header>
  )
}
