import { ClipboardDocumentIcon, TrashIcon } from '@heroicons/react/24/outline'
import { getPromptImagePair } from '../../utils/promptImages'

export default function AdminPromptList({ prompts, filter, setFilter, onDelete }) {
  return (
    <section className="glass-card" style={{ padding: '28px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#e2e2f0' }}>All Prompts</h2>
        <div style={{ width: '320px' }}>
          <input
            className="input-field"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter prompts..."
          />
        </div>
      </div>

      <div style={{ display: 'grid', gap: '14px' }}>
        {prompts.map((prompt) => {
          const { beforeUrl, afterUrl, beforeFallback, afterFallback } = getPromptImagePair({
            title: prompt.title,
            promptText: prompt.promptText,
            exampleImageUrl: prompt.exampleImageUrl,
          })
          return (
            <div key={prompt.id} className="prompt-card" style={{ cursor: 'default' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr 110px', gap: '16px', alignItems: 'center' }}>
                <div className="preview-grid compact">
                  <div className="preview-tile">
                    <img src={beforeUrl} alt="Before" onError={(e) => { e.currentTarget.src = beforeFallback }} />
                    <span>Before</span>
                  </div>
                  <div className="preview-tile">
                    <img src={afterUrl} alt="After" onError={(e) => { e.currentTarget.src = afterFallback }} />
                    <span>After</span>
                  </div>
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#e2e2f0' }}>{prompt.title}</h3>
                    {prompt.category?.name && <span className="category-badge">{prompt.category.name}</span>}
                  </div>
                  <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                    {prompt.promptText.slice(0, 120)}...
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {(prompt.tags || []).slice(0, 5).map((t) => (
                      <span key={t.tag?.id || t.tagId} className="tag-badge">{t.tag?.name || 'Tag'}</span>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center' }}>
                  <button
                    className="btn-secondary"
                    onClick={() => navigator.clipboard.writeText(prompt.promptText)}
                  >
                    <ClipboardDocumentIcon style={{ width: '14px', height: '14px' }} />
                    Copy
                  </button>
                  <button
                    className="btn-secondary"
                    style={{ color: '#f43f5e', borderColor: 'rgba(244, 63, 94, 0.2)' }}
                    onClick={() => { if (confirm('Delete this prompt?')) onDelete(prompt.id) }}
                  >
                    <TrashIcon style={{ width: '14px', height: '14px' }} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
