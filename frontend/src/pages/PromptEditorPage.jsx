import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  ArrowLeftIcon,
  CheckIcon,
  SparklesIcon,
  TagIcon,
  InformationCircleIcon,
  StarIcon,
} from '@heroicons/react/24/outline'
import { getPrompt, createPrompt, updatePrompt, getCategories, getTags, createTag } from '../services/api'

export default function PromptEditorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const queryClient = useQueryClient()
  const isEdit = !!id

  const [formData, setFormData] = useState({
    title: '',
    promptText: '',
    categoryId: '',
    notes: '',
    isFavorite: false,
    rating: 0,
    tagIds: [],
    parentId: null
  })

  const [newTagName, setNewTagName] = useState('')

  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: getCategories })
  const { data: existingTags = [] } = useQuery({ queryKey: ['tags'], queryFn: getTags })

  const { data: promptToEdit } = useQuery({
    queryKey: ['prompt', id],
    queryFn: () => getPrompt(id),
    enabled: isEdit
  })

  useEffect(() => {
    if (isEdit && promptToEdit) {
      setFormData({
        title: promptToEdit.title,
        promptText: promptToEdit.promptText,
        categoryId: promptToEdit.categoryId || '',
        notes: promptToEdit.notes || '',
        isFavorite: promptToEdit.isFavorite || false,
        rating: promptToEdit.rating || 0,
        tagIds: promptToEdit.tags?.map(pt => pt.tagId) || [],
        parentId: promptToEdit.parentId
      })
    } else if (!isEdit && location.state) {
       // Variation preset
       setFormData({
         ...formData,
         title: `${location.state.baseTitle} (Variation)`,
         promptText: location.state.baseText,
         categoryId: location.state.categoryId || '',
         tagIds: location.state.tagIds || [],
         parentId: location.state.parentId
       })
    }
  }, [isEdit, promptToEdit, location.state])

  const { mutate: submitMutate, isPending } = useMutation({
    mutationFn: (data) => isEdit ? updatePrompt(id, data) : createPrompt(data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['prompts'] })
      queryClient.invalidateQueries({ queryKey: ['prompt', res.id] })
      navigate(`/prompts/${res.id}`)
    }
  })

  const { mutate: addTagMutate } = useMutation({
     mutationFn: createTag,
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ['tags'] })
       setNewTagName('')
     }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title || !formData.promptText) return
    submitMutate(formData)
  }

  const toggleTag = (tagId) => {
    setFormData(prev => ({
      ...prev,
      tagIds: prev.tagIds.includes(tagId)
        ? prev.tagIds.filter(id => id !== tagId)
        : [...prev.tagIds, tagId]
    }))
  }

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button className="btn-ghost" onClick={() => navigate(-1)} style={{ padding: '8px' }}>
          <ArrowLeftIcon style={{ width: '20px', height: '20px' }} />
        </button>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#fff' }}>
            {isEdit ? 'Edit Prompt' : formData.parentId ? 'Create Variation' : 'Create New Prompt'}
          </h1>
          <p style={{ fontSize: '14px', color: '#6b7280' }}>
            {formData.parentId ? 'Refining an existing prompt into something new.' : 'Fill out the details below to add a prompt to your library.'}
          </p>
        </div>
      </header>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {/* Basic Info */}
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

        {/* Tags */}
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
              onKeyDown={e => { if(e.key === 'Enter') { e.preventDefault(); if(newTagName) addTagMutate(newTagName); } }}
            />
            <button
               type="button"
               className="btn-secondary"
               onClick={() => { if(newTagName) addTagMutate(newTagName); }}
            >
              Add
            </button>
          </div>
        </section>

        {/* Extra Info */}
        <section className="glass-card" style={{ padding: '32px' }}>
           <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#e2e2f0', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <InformationCircleIcon style={{ width: '18px', height: '18px', color: '#8b5cf6' }} />
            Additional Notes
          </h3>
          <textarea
             className="input-field"
             placeholder="Tips for model settings, sampler, CFG scale, or desired results..."
             rows={4}
             value={formData.notes}
             onChange={e => setFormData({ ...formData, notes: e.target.value })}
          />
        </section>

        {/* Form Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '16px', marginBottom: '60px' }}>
          <button type="button" className="btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
          <button type="submit" className="btn-primary" disabled={isPending} style={{ padding: '12px 32px' }}>
            <SparklesIcon style={{ width: '18px', height: '18px' }} />
            {isEdit ? 'Update Changes' : 'Save Prompt'}
          </button>
        </div>
      </form>
    </div>
  )
}
