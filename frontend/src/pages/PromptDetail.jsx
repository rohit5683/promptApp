import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  ClipboardDocumentIcon,
  HeartIcon,
  PencilSquareIcon,
  TrashIcon,
  ArrowLeftIcon,
  SparklesIcon,
  StarIcon,
  ClockIcon,
  ChatBubbleLeftEllipsisIcon,
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid'
import { getPrompt, deletePrompt, toggleFavorite, recordUsage } from '../services/api'
import TagBadge from '../components/TagBadge'

export default function PromptDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [copied, setCopied] = useState(false)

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
    <div style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Top Nav */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <button className="btn-ghost" onClick={() => navigate(-1)} style={{ gap: '10px' }}>
          <ArrowLeftIcon style={{ width: '16px', height: '16px' }} />
          Back
        </button>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-secondary" onClick={() => favMutate()} style={{ minWidth: '120px' }}>
            {prompt.isFavorite
              ? <><HeartSolid style={{ width: '18px', height: '18px', color: '#f43f5e' }} /> Liked</>
              : <><HeartIcon style={{ width: '18px', height: '18px' }} /> Favorite</>}
          </button>
          <button className="btn-secondary" onClick={() => navigate(`/editor/${id}`)}>
            <PencilSquareIcon style={{ width: '18px', height: '18px' }} />
            Edit
          </button>
          <button
            className="btn-secondary"
            style={{ color: '#f43f5e', borderColor: 'rgba(244, 63, 94, 0.2)' }}
            onClick={() => { if(confirm('Delete this prompt?')) deleteMutate() }}
          >
            <TrashIcon style={{ width: '18px', height: '18px' }} />
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
        {/* Main Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Header */}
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

             {/* Prompt Text Box */}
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
                 onClick={handleCopy}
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

             {/* Tags */}
             <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
               {tags.map(tag => (
                 <TagBadge key={tag.id} tag={tag} />
               ))}
             </div>
          </section>

          {/* Notes */}
          {prompt.notes && (
            <section className="glass-card" style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#e2e2f0', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ChatBubbleLeftEllipsisIcon style={{ width: '18px', height: '18px', color: '#8b5cf6' }} />
                Creator Notes
              </h2>
              <p style={{ color: '#9ca3af', lineHeight: 1.6, fontSize: '14px' }}>{prompt.notes}</p>
            </section>
          )}

          {/* Variations Section */}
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

          {/* Create Variation Button */}
          <button
             className="btn-secondary"
             style={{ width: '100%', padding: '16px', borderStyle: 'dashed', background: 'transparent' }}
             onClick={() => navigate('/editor', { state: { parentId: prompt.id, baseTitle: prompt.title, baseText: prompt.promptText, categoryId: prompt.categoryId, tagIds: tags.map(t => t.id) } })}
          >
            <PlusIcon style={{ width: '20px', height: '20px' }} />
            Create a Variation
          </button>
        </div>

        {/* Sidebar Info */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Example Image Placeholder */}
          <div style={{
            aspectRatio: '1', borderRadius: '16px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#3d3d55', flexDirection: 'column', gap: '12px'
          }}>
             <SparklesIcon style={{ width: '48px', height: '48px', opacity: 0.1 }} />
             <span style={{ fontSize: '12px' }}>No example image</span>
          </div>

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
      </div>
    </div>
  )
}

// Small helper for UI consistency
function BoltIcon(props) {
  return (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 22.5 12 13.5H3.75z" />
    </svg>
  )
}

function PlusIcon(props) {
  return (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  )
}
