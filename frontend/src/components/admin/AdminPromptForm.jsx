import { PlusIcon, SparklesIcon } from '@heroicons/react/24/outline'

export default function AdminPromptForm({
  categories,
  tags,
  formData,
  setFormData,
  onSubmit,
  creating,
  onReset,
}) {
  const toggleTag = (id) => {
    setFormData((prev) => ({
      ...prev,
      tagIds: prev.tagIds.includes(id)
        ? prev.tagIds.filter((tagId) => tagId !== id)
        : [...prev.tagIds, id],
    }))
  }

  return (
    <section className="glass-card" style={{ padding: '28px', marginBottom: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
        <SparklesIcon style={{ width: '18px', height: '18px', color: '#a855f7' }} />
        <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#e2e2f0' }}>Create Prompt</h2>
      </div>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: '18px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>Title</label>
            <input
              className="input-field"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Cinematic Desert City at Dusk"
            />
          </div>
          <div>
            <label style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>Category</label>
            <select
              className="input-field"
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
            >
              <option value="">Uncategorized</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>Prompt Text</label>
          <textarea
            className="input-field"
            rows={4}
            value={formData.promptText}
            onChange={(e) => setFormData({ ...formData, promptText: e.target.value })}
            placeholder="Describe the scene, lighting, and style..."
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>Example Image URL</label>
            <input
              className="input-field"
              value={formData.exampleImageUrl}
              onChange={(e) => setFormData({ ...formData, exampleImageUrl: e.target.value })}
              placeholder="https://..."
            />
          </div>
          <div>
            <label style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>Rating</label>
            <select
              className="input-field"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
            >
              {[0, 1, 2, 3, 4, 5].map((r) => (
                <option key={r} value={r}>{r === 0 ? 'No rating' : r}</option>
              ))}
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '22px' }}>
            <label style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>Favorite</label>
            <input
              type="checkbox"
              checked={formData.isFavorite}
              onChange={(e) => setFormData({ ...formData, isFavorite: e.target.checked })}
            />
          </div>
        </div>

        <div>
          <label style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600 }}>Tags</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
            {tags.map((tag) => {
              const selected = formData.tagIds.includes(tag.id)
              return (
                <button
                  type="button"
                  key={tag.id}
                  onClick={() => toggleTag(tag.id)}
                  className="tag-badge"
                  style={{
                    cursor: 'pointer',
                    background: selected ? 'rgba(124, 58, 237, 0.35)' : undefined,
                    borderColor: selected ? 'rgba(124, 58, 237, 0.6)' : undefined,
                    color: selected ? '#ddd6fe' : undefined,
                  }}
                >
                  {tag.name}
                </button>
              )
            })}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button
            type="button"
            className="btn-ghost"
            onClick={onReset}
          >
            Reset
          </button>
          <button className="btn-primary" type="submit" disabled={creating}>
            <PlusIcon style={{ width: '16px', height: '16px' }} />
            {creating ? 'Saving...' : 'Save Prompt'}
          </button>
        </div>
      </form>
    </section>
  )
}
