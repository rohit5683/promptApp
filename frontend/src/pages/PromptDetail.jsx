import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getPrompt, deletePrompt, toggleFavorite, recordUsage } from '../services/api'
import PromptDetailHeader from '../components/prompts/PromptDetailHeader'
import PromptDetailMain from '../components/prompts/PromptDetailMain'
import PromptDetailSidebar from '../components/prompts/PromptDetailSidebar'
import { isAdminAuthenticated } from '../utils/adminAuth'

export default function PromptDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [copied, setCopied] = useState(false)
  const canManage = isAdminAuthenticated()

  const { data: prompt, isLoading } = useQuery({
    queryKey: ['prompt', id],
    queryFn: () => getPrompt(id)
  })

  const { mutate: favMutate } = useMutation({
    mutationFn: () => toggleFavorite(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['prompt', id] })
  })

  const { mutate: deleteMutate } = useMutation({
    mutationFn: () => deletePrompt(id),
    onSuccess: () => navigate('/library')
  })

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt.promptText)
    await recordUsage(id)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    queryClient.invalidateQueries({ queryKey: ['prompt', id] })
  }

  if (isLoading) return <div style={{ padding: '40px' }}><div className="shimmer" style={{ height: '400px', borderRadius: '16px' }} /></div>
  if (!prompt) return <div style={{ padding: '40px', color: '#fff' }}>Prompt not found</div>

  const tags = prompt.tags?.map(pt => pt.tag) || []
  const dateStr = new Date(prompt.createdAt).toLocaleDateString(undefined, {
    month: 'short', day: 'numeric', year: 'numeric'
  })

  return (
    <div className="page-shell" style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <PromptDetailHeader
        prompt={prompt}
        onBack={() => navigate(-1)}
        onFavorite={() => favMutate()}
        onEdit={() => navigate(`/editor/${id}`)}
        onDelete={() => { if (confirm('Delete this prompt?')) deleteMutate() }}
        canManage={canManage}
      />

      <div className="responsive-detail-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <PromptDetailMain prompt={prompt} tags={tags} onCopy={handleCopy} copied={copied} />
          {canManage && (
            <button
              className="btn-secondary"
              style={{ width: '100%', padding: '16px', borderStyle: 'dashed', background: 'transparent' }}
              onClick={() => navigate('/editor', { state: { parentId: prompt.id, baseTitle: prompt.title, baseText: prompt.promptText, categoryId: prompt.categoryId, tagIds: tags.map(t => t.id) } })}
            >
              Create a Variation
            </button>
          )}
        </div>

        <PromptDetailSidebar prompt={prompt} dateStr={dateStr} />
      </div>
    </div>
  )
}
