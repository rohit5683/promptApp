import { getPromptImagePair } from '../../utils/promptImages'

export default function PromptVisualPreview({ prompt }) {
  const { beforeUrl, afterUrl, beforeFallback, afterFallback } = getPromptImagePair({
    title: prompt.title,
    promptText: prompt.promptText,
    exampleImageUrl: prompt.exampleImageUrl,
  })

  return (
    <div className="glass-card" style={{ padding: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#e2e2f0' }}>Visual Preview</h3>
        <span style={{ fontSize: '11px', color: '#6b7280' }}>Before → After</span>
      </div>
      <div className="preview-grid large">
        <div className="preview-tile large">
          <img
            src={beforeUrl}
            alt="Before preview"
            onError={(e) => { e.currentTarget.src = beforeFallback }}
          />
          <span>Before</span>
        </div>
        <div className="preview-tile large">
          <img
            src={afterUrl}
            alt="After preview"
            onError={(e) => { e.currentTarget.src = afterFallback }}
          />
          <span>After</span>
        </div>
      </div>
    </div>
  )
}
