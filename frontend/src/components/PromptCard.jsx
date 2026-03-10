import { useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  ClipboardDocumentIcon,
  HeartIcon,
  PencilSquareIcon,
  StarIcon,
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid'
import { toggleFavorite, recordUsage } from '../services/api'

export default function PromptCard({ prompt, showActions = true }) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { mutate: favMutate } = useMutation({
    mutationFn: () => toggleFavorite(prompt.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['prompts'] })
    },
  })

  const handleCopy = async (e) => {
    e.stopPropagation()
    await navigator.clipboard.writeText(prompt.promptText)
    await recordUsage(prompt.id)
    queryClient.invalidateQueries({ queryKey: ['prompts'] })
  }

  const handleFav = (e) => {
    e.stopPropagation()
    favMutate()
  }

  const handleEdit = (e) => {
    e.stopPropagation()
    navigate(`/editor/${prompt.id}`)
  }

  const preview = prompt.promptText.length > 110
    ? prompt.promptText.slice(0, 110) + '…'
    : prompt.promptText

  const tags = prompt.tags?.map(pt => pt.tag) || []

  return (
    <div className="prompt-card fade-in" onClick={() => navigate(`/prompts/${prompt.id}`)}>
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px', gap: '12px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{
            fontSize: '14px', fontWeight: 600, color: '#e2e2f0',
            marginBottom: '6px', lineHeight: 1.4,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{prompt.title}</h3>
          {prompt.category && (
            <span className="category-badge">{prompt.category.name}</span>
          )}
        </div>
        <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
          {showActions && (
            <>
              <button className="btn-ghost" onClick={handleFav} title="Toggle Favorite" style={{ padding: '5px' }}>
                {prompt.isFavorite
                  ? <HeartSolid style={{ width: '16px', height: '16px', color: '#f43f5e' }} />
                  : <HeartIcon style={{ width: '16px', height: '16px' }} />}
              </button>
              <button className="btn-ghost" onClick={handleEdit} title="Edit" style={{ padding: '5px' }}>
                <PencilSquareIcon style={{ width: '16px', height: '16px' }} />
              </button>
              <button className="btn-ghost" onClick={handleCopy} title="Copy Prompt" style={{ padding: '5px' }}>
                <ClipboardDocumentIcon style={{ width: '16px', height: '16px' }} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Prompt preview */}
      <p style={{
        fontSize: '12px', color: '#6b7280', lineHeight: 1.6,
        marginBottom: '12px', fontFamily: 'monospace',
        background: 'rgba(0,0,0,0.2)', borderRadius: '8px',
        padding: '8px 10px',
      }}>{preview}</p>

      {/* Tags */}
      {tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '10px' }}>
          {tags.slice(0, 4).map(tag => (
            <span key={tag.id} className="tag-badge">{tag.name}</span>
          ))}
          {tags.length > 4 && (
            <span className="tag-badge">+{tags.length - 4}</span>
          )}
        </div>
      )}

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {prompt.rating && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} style={{
                  width: '12px', height: '12px',
                  color: i < prompt.rating ? '#f59e0b' : '#2d2d40',
                  fill: i < prompt.rating ? '#f59e0b' : 'none',
                }} />
              ))}
            </div>
          )}
        </div>
        <div style={{ fontSize: '11px', color: '#3d3d55' }}>
          {prompt.usageCount > 0 && `Used ${prompt.usageCount}×`}
        </div>
      </div>
    </div>
  )
}
