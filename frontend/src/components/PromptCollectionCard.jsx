import { useNavigate } from 'react-router-dom'
import { FolderIcon, ClockIcon } from '@heroicons/react/24/outline'

export default function PromptCollectionCard({ collection }) {
  const navigate = useNavigate()

  // Simplified formatting for last updated
  const dateStr = new Date(collection.updatedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  })

  return (
    <div
      className="prompt-card fade-in"
      onClick={() => navigate('/collections')}
      style={{ padding: '24px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <div style={{
          width: '40px', height: '40px',
          background: 'rgba(124, 58, 237, 0.15)',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#8b5cf6',
        }}>
          <FolderIcon style={{ width: '20px', height: '20px' }} />
        </div>
        <div>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e2e2f0' }}>{collection.name}</h3>
          <div style={{ fontSize: '12px', color: '#6b7280' }}>
            {collection._count?.prompts || 0} prompts
          </div>
        </div>
      </div>

      <p style={{
        fontSize: '13px', color: '#9ca3af',
        lineHeight: 1.5, marginBottom: '20px',
        minHeight: '40px'
      }}>
        {collection.description || 'No description provided.'}
      </p>

      <div style={{
        display: 'flex', alignItems: 'center', gap: '6px',
        fontSize: '11px', color: '#525270', paddingTop: '12px',
        borderTop: '1px solid rgba(255,255,255,0.05)'
      }}>
        <ClockIcon style={{ width: '12px', height: '12px' }} />
        Updated {dateStr}
      </div>
    </div>
  )
}
