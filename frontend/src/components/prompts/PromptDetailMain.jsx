import { ClipboardDocumentIcon, SparklesIcon, StarIcon, ChatBubbleLeftEllipsisIcon } from '@heroicons/react/24/outline'
import TagBadge from '../TagBadge'
import { Link } from 'react-router-dom'

export default function PromptDetailMain({ prompt, tags, onCopy, copied }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <section className="glass-card" style={{ padding: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <span className="category-badge" style={{ fontSize: '13px', padding: '4px 14px' }}>{prompt.category?.name || 'Uncategorized'}</span>
          {prompt.rating && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px', marginLeft: '10px' }}>
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} style={{
                  width: '14px', height: '14px',
                  color: i < prompt.rating ? '#f59e0b' : '#2d2d40',
                  fill: i < prompt.rating ? '#f59e0b' : 'none',
                }} />
              ))}
            </div>
          )}
        </div>
        <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '24px', lineHeight: 1.2 }}>{prompt.title}</h1>

        <div style={{ position: 'relative', marginBottom: '32px' }}>
          <div style={{
            padding: '24px',
            background: 'rgba(0,0,0,0.3)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '16px',
            color: '#c4b5fd',
            fontFamily: 'monospace',
            fontSize: '15px',
            lineHeight: 1.8,
            whiteSpace: 'pre-wrap',
            maxHeight: '400px',
            overflowY: 'auto'
          }}>
            {prompt.promptText}
          </div>
          <button
            onClick={onCopy}
            className="btn-primary"
            style={{
              position: 'absolute', right: '12px', top: '12px',
              padding: '8px 16px', fontSize: '12px',
              background: copied ? '#10b981' : undefined
            }}
          >
            <ClipboardDocumentIcon style={{ width: '16px', height: '16px' }} />
            {copied ? 'Copied!' : 'Copy Prompt'}
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {tags.map(tag => (
            <TagBadge key={tag.id} tag={tag} />
          ))}
        </div>
      </section>

      {prompt.notes && (
        <section className="glass-card" style={{ padding: '24px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#e2e2f0', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ChatBubbleLeftEllipsisIcon style={{ width: '18px', height: '18px', color: '#8b5cf6' }} />
            Creator Notes
          </h2>
          <p style={{ color: '#9ca3af', lineHeight: 1.6, fontSize: '14px' }}>{prompt.notes}</p>
        </section>
      )}

      {prompt.variations?.length > 0 && (
        <section>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#e2e2f0', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SparklesIcon style={{ width: '20px', height: '20px', color: '#a855f7' }} />
            Variations
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {prompt.variations.map(v => (
              <Link key={v.id} to={`/prompts/${v.id}`} style={{ textDecoration: 'none' }}>
                <div className="prompt-card" style={{ padding: '16px' }}>
                  <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#e2e2f0', marginBottom: '8px' }}>{v.title}</h4>
                  <p style={{ fontSize: '11px', color: '#6b7280' }}>
                    {v.promptText.slice(0, 60)}...
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
