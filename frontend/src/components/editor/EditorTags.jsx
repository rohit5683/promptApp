import { CheckIcon, TagIcon } from '@heroicons/react/24/outline'

export default function EditorTags({ formData, setFormData, existingTags, newTagName, setNewTagName, addTagMutate }) {
  const toggleTag = (tagId) => {
    setFormData(prev => ({
      ...prev,
      tagIds: prev.tagIds.includes(tagId)
        ? prev.tagIds.filter(id => id !== tagId)
        : [...prev.tagIds, tagId]
    }))
  }

  return (
    <section className="glass-card" style={{ padding: '32px' }}>
      <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#e2e2f0', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <TagIcon style={{ width: '18px', height: '18px', color: '#8b5cf6' }} />
        Tags
      </h3>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
        {existingTags.map(tag => {
          const selected = formData.tagIds.includes(tag.id)
          return (
            <button
              key={tag.id}
              type="button"
              onClick={() => toggleTag(tag.id)}
              className="tag-badge"
              style={{
                cursor: 'pointer', outline: 'none',
                background: selected ? 'rgba(124, 58, 237, 0.35)' : undefined,
                borderColor: selected ? 'rgba(124, 58, 237, 0.6)' : undefined,
                color: selected ? '#ddd6fe' : undefined,
              }}
            >
              {tag.name}
              {selected && <CheckIcon style={{ width: '10px', height: '10px', marginLeft: '4px' }} />}
            </button>
          )
        })}
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          className="input-field"
          placeholder="Add custom tag..."
          style={{ flex: 1 }}
          value={newTagName}
          onChange={e => setNewTagName(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (newTagName) addTagMutate(newTagName) } }}
        />
        <button
          type="button"
          className="btn-secondary"
          onClick={() => { if (newTagName) addTagMutate(newTagName) }}
        >
          Add
        </button>
      </div>
    </section>
  )
}
