import { getPromptImagePair } from '../../utils/promptImages'

export default function EditorPreview({ formData }) {
  const { beforeUrl, afterUrl, beforeFallback, afterFallback } = getPromptImagePair({
    title: formData.title || 'Untitled',
    promptText: formData.promptText || 'Prompt preview',
    exampleImageUrl: formData.exampleImageUrl,
  })

  return (
    <section className="glass-card" style={{ padding: '32px' }}>
      <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#e2e2f0', marginBottom: '20px' }}>
        Before / After Preview
      </h3>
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
    </section>
  )
}
