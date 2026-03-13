import { Link } from 'react-router-dom'
import { ClockIcon } from '@heroicons/react/24/outline'
import PromptVisualPreview from './PromptVisualPreview'

function BoltIcon(props) {
  return (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 22.5 12 13.5H3.75z" />
    </svg>
  )
}

export default function PromptDetailSidebar({ prompt, dateStr }) {
  return (
    <aside style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <PromptVisualPreview prompt={prompt} />

      <section className="glass-card" style={{ padding: '20px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#fff', marginBottom: '16px' }}>Stats & Info</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
            <span style={{ color: '#6b7280', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ClockIcon style={{ width: '14px', height: '14px' }} /> Created
            </span>
            <span style={{ color: '#e2e2f0' }}>{dateStr}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
            <span style={{ color: '#6b7280', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BoltIcon style={{ width: '14px', height: '14px' }} /> Times Used
            </span>
            <span style={{ color: '#e2e2f0' }}>{prompt.usageCount}</span>
          </div>
          {prompt.parent && (
            <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '6px' }}>Variation of:</div>
              <Link to={`/prompts/${prompt.parent.id}`} style={{ fontSize: '13px', color: '#8b5cf6', textDecoration: 'none', fontWeight: 600 }}>
                {prompt.parent.title}
              </Link>
            </div>
          )}
        </div>
      </section>
    </aside>
  )
}
