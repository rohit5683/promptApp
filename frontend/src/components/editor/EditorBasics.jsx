import { StarIcon } from '@heroicons/react/24/outline'

export default function EditorBasics({ formData, setFormData, categories }) {
  return (
    <section className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#9ca3af', marginBottom: '8px' }}>Prompt Title</label>
        <input
          className="input-field"
          placeholder="e.g. Cinematic Portrait of a Cyberpunk Girl"
          value={formData.title}
          onChange={e => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#9ca3af', marginBottom: '8px' }}>Prompt Text</label>
        <textarea
          className="input-field"
          placeholder="Paste your prompt here..."
          rows={6}
          style={{ fontFamily: 'monospace', resize: 'vertical' }}
          value={formData.promptText}
          onChange={e => setFormData({ ...formData, promptText: e.target.value })}
          required
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#9ca3af', marginBottom: '8px' }}>Category</label>
          <select
            className="input-field"
            value={formData.categoryId}
            onChange={e => setFormData({ ...formData, categoryId: e.target.value })}
          >
            <option value="">Select Category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#9ca3af', marginBottom: '8px' }}>Initial Rating</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '42px' }}>
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                type="button"
                onClick={() => setFormData({ ...formData, rating: star })}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}
              >
                <StarIcon style={{
                  width: '20px', height: '20px',
                  color: star <= formData.rating ? '#f59e0b' : '#3d3d55',
                  fill: star <= formData.rating ? '#f59e0b' : 'none'
                }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
