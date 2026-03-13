import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import {
  createCollection,
  createPrompt,
  createCategory,
  createTag,
  deleteCollection,
  deletePrompt,
  deleteCategory,
  deleteTag,
  getCategories,
  getCollections,
  getPrompts,
  getTags,
  removePromptImage,
  updateCollection,
  updatePrompt,
  updateCategory,
  updateTag,
  uploadPromptImage,
} from '../services/api'
import AdminHeader from '../components/admin/AdminHeader'
import { clearAdminAuthenticated } from '../utils/adminAuth'

const promptInitial = {
  title: '',
  promptText: '',
  categoryId: '',
  notes: '',
  exampleImageUrl: '',
  isFavorite: false,
  rating: 0,
  tagIds: [],
}

const collectionInitial = {
  name: '',
  description: '',
  promptIds: [],
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [activeTab, setActiveTab] = useState('prompts')
  const [promptForm, setPromptForm] = useState(promptInitial)
  const [editingPromptId, setEditingPromptId] = useState(null)
  const [collectionForm, setCollectionForm] = useState(collectionInitial)
  const [editingCollectionId, setEditingCollectionId] = useState(null)
  const [categoryInput, setCategoryInput] = useState('')
  const [tagInput, setTagInput] = useState('')
  const [editingCategoryId, setEditingCategoryId] = useState(null)
  const [editingTagId, setEditingTagId] = useState(null)
  const [search, setSearch] = useState('')
  const [uploadingPromptId, setUploadingPromptId] = useState(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadMessage, setUploadMessage] = useState('')

  const { data: prompts = [] } = useQuery({ queryKey: ['prompts'], queryFn: () => getPrompts() })
  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: getCategories })
  const { data: tags = [] } = useQuery({ queryKey: ['tags'], queryFn: getTags })
  const { data: collections = [] } = useQuery({ queryKey: ['collections'], queryFn: getCollections })

  const refreshAll = () => {
    queryClient.invalidateQueries({ queryKey: ['prompts'] })
    queryClient.invalidateQueries({ queryKey: ['categories'] })
    queryClient.invalidateQueries({ queryKey: ['tags'] })
    queryClient.invalidateQueries({ queryKey: ['collections'] })
  }

  const promptMutation = useMutation({
    mutationFn: ({ id, data }) => (id ? updatePrompt(id, data) : createPrompt(data)),
    onSuccess: () => {
      refreshAll()
      setEditingPromptId(null)
      setPromptForm(promptInitial)
    },
  })

  const deletePromptMutation = useMutation({
    mutationFn: deletePrompt,
    onSuccess: refreshAll,
  })

  const uploadImageMutation = useMutation({
    mutationFn: ({ id, file }) => uploadPromptImage(
      id,
      file,
      (event) => {
        if (!event.total) return
        const pct = Math.round((event.loaded / event.total) * 100)
        setUploadProgress(pct)
      }
    ),
    onSuccess: () => {
      refreshAll()
      setUploadMessage('Image uploaded successfully.')
      setTimeout(() => setUploadMessage(''), 2500)
    },
    onError: (err) => {
      setUploadMessage(`Upload failed: ${err?.response?.data?.error || err.message}`)
    },
    onSettled: () => {
      setUploadingPromptId(null)
      setUploadProgress(0)
    },
  })

  const removeImageMutation = useMutation({
    mutationFn: removePromptImage,
    onSuccess: () => {
      refreshAll()
      setUploadMessage('Image removed.')
      setTimeout(() => setUploadMessage(''), 2000)
    },
  })

  const categoryMutation = useMutation({
    mutationFn: ({ id, name }) => (id ? updateCategory(id, name) : createCategory(name)),
    onSuccess: () => {
      refreshAll()
      setCategoryInput('')
      setEditingCategoryId(null)
    },
  })

  const deleteCategoryMutation = useMutation({
    mutationFn: deleteCategory,
    onSuccess: refreshAll,
  })

  const tagMutation = useMutation({
    mutationFn: ({ id, name }) => (id ? updateTag(id, name) : createTag(name)),
    onSuccess: () => {
      refreshAll()
      setTagInput('')
      setEditingTagId(null)
    },
  })

  const deleteTagMutation = useMutation({
    mutationFn: deleteTag,
    onSuccess: refreshAll,
  })

  const collectionMutation = useMutation({
    mutationFn: ({ id, data }) => (id ? updateCollection(id, data) : createCollection(data)),
    onSuccess: () => {
      refreshAll()
      setEditingCollectionId(null)
      setCollectionForm(collectionInitial)
    },
  })

  const deleteCollectionMutation = useMutation({
    mutationFn: deleteCollection,
    onSuccess: refreshAll,
  })

  const visiblePrompts = useMemo(() => {
    if (!search) return prompts
    const q = search.toLowerCase()
    return prompts.filter((p) => p.title?.toLowerCase().includes(q) || p.promptText?.toLowerCase().includes(q))
  }, [prompts, search])

  const startEditPrompt = (prompt) => {
    setEditingPromptId(prompt.id)
    setPromptForm({
      title: prompt.title || '',
      promptText: prompt.promptText || '',
      categoryId: prompt.categoryId || '',
      notes: prompt.notes || '',
      exampleImageUrl: prompt.exampleImageUrl || '',
      isFavorite: !!prompt.isFavorite,
      rating: prompt.rating || 0,
      tagIds: prompt.tagIds || [],
    })
    setActiveTab('prompts')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const startEditCollection = (collection) => {
    setEditingCollectionId(collection.id)
    setCollectionForm({
      name: collection.name || '',
      description: collection.description || '',
      promptIds: (collection.prompts || []).map((p) => p.prompt?.id).filter(Boolean),
    })
    setActiveTab('collections')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const promptCount = prompts.length
  const collectionCount = collections.length
  const categoryCount = categories.length
  const tagCount = tags.length

  return (
    <div className="page-shell">
      <AdminHeader
        rightAction={(
          <button
            className="btn-ghost"
            onClick={() => {
              clearAdminAuthenticated()
              navigate('/admin/login')
            }}
            style={{ height: 'fit-content' }}
          >
            Logout
          </button>
        )}
      />

      <div className="soft-panel" style={{ marginBottom: '22px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
          <Stat label="Prompts" value={promptCount} />
          <Stat label="Collections" value={collectionCount} />
          <Stat label="Categories" value={categoryCount} />
          <Stat label="Tags" value={tagCount} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <TabButton label="Prompts" active={activeTab === 'prompts'} onClick={() => setActiveTab('prompts')} />
        <TabButton label="Categories" active={activeTab === 'categories'} onClick={() => setActiveTab('categories')} />
        <TabButton label="Tags" active={activeTab === 'tags'} onClick={() => setActiveTab('tags')} />
        <TabButton label="Collections" active={activeTab === 'collections'} onClick={() => setActiveTab('collections')} />
      </div>

      {activeTab === 'prompts' && (
        <>
          <section className="glass-card" style={{ padding: '20px', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '14px' }}>
              {editingPromptId ? 'Edit Prompt' : 'Create Prompt'}
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                promptMutation.mutate({ id: editingPromptId, data: promptForm })
              }}
              style={{ display: 'grid', gap: '12px' }}
            >
              <div className="admin-form-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)', gap: '12px' }}>
                <input className="input-field" placeholder="Title" value={promptForm.title} onChange={(e) => setPromptForm({ ...promptForm, title: e.target.value })} required />
                <select className="input-field" value={promptForm.categoryId} onChange={(e) => setPromptForm({ ...promptForm, categoryId: e.target.value })}>
                  <option value="">Uncategorized</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <textarea className="input-field" rows={4} placeholder="Prompt text" value={promptForm.promptText} onChange={(e) => setPromptForm({ ...promptForm, promptText: e.target.value })} required />
              <div className="admin-form-grid-wide" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr) 110px 120px', gap: '12px' }}>
                <input className="input-field" placeholder="External image URL" value={promptForm.exampleImageUrl} onChange={(e) => setPromptForm({ ...promptForm, exampleImageUrl: e.target.value })} />
                <input className="input-field" placeholder="Notes" value={promptForm.notes} onChange={(e) => setPromptForm({ ...promptForm, notes: e.target.value })} />
                <select className="input-field" value={promptForm.rating} onChange={(e) => setPromptForm({ ...promptForm, rating: Number(e.target.value) })}>
                  {[0, 1, 2, 3, 4, 5].map((r) => <option key={r} value={r}>{r === 0 ? 'No rating' : `${r} stars`}</option>)}
                </select>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9ca3af', fontSize: '12px' }}>
                  <input type="checkbox" checked={promptForm.isFavorite} onChange={(e) => setPromptForm({ ...promptForm, isFavorite: e.target.checked })} />
                  Favorite
                </label>
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '6px' }}>Tags</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {tags.map((tag) => {
                    const selected = promptForm.tagIds.includes(tag.id)
                    return (
                      <button
                        key={tag.id}
                        type="button"
                        className="tag-badge"
                        style={{
                          cursor: 'pointer',
                          background: selected ? 'rgba(245, 158, 11, 0.26)' : undefined,
                          borderColor: selected ? 'rgba(245, 158, 11, 0.55)' : undefined,
                        }}
                        onClick={() => setPromptForm((prev) => ({
                          ...prev,
                          tagIds: selected ? prev.tagIds.filter((id) => id !== tag.id) : [...prev.tagIds, tag.id],
                        }))}
                      >
                        {tag.name}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                {editingPromptId && (
                  <button type="button" className="btn-ghost" onClick={() => { setEditingPromptId(null); setPromptForm(promptInitial) }}>
                    Cancel edit
                  </button>
                )}
                <button type="submit" className="btn-primary" disabled={promptMutation.isPending}>
                  {editingPromptId ? 'Update Prompt' : 'Create Prompt'}
                </button>
              </div>
            </form>
          </section>

          <section className="glass-card" style={{ padding: '20px' }}>
            <div className="section-header">
              <div className="section-title">Manage Prompts</div>
              <input className="input-field" placeholder="Search prompts..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: '280px' }} />
            </div>
            {uploadMessage && (
              <div className="soft-panel" style={{ marginBottom: '12px', padding: '10px 12px', color: '#f8fafc', fontSize: '12px' }}>
                {uploadMessage}
              </div>
            )}
            <div style={{ display: 'grid', gap: '10px' }}>
              {visiblePrompts.map((prompt) => (
                <div key={prompt.id} className="soft-panel" style={{ padding: '14px' }}>
                  <div className="admin-row-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: '12px', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '15px', color: '#fff', fontWeight: 700 }}>{prompt.title}</div>
                      <div style={{ fontSize: '12px', color: '#9ca3af' }}>{prompt.promptText?.slice(0, 140)}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                      <label className="btn-secondary" style={{ cursor: 'pointer' }}>
                        {uploadingPromptId === prompt.id ? `Uploading ${uploadProgress}%` : 'Upload Image'}
                        <input
                          type="file"
                          accept="image/*"
                          style={{ display: 'none' }}
                          disabled={uploadImageMutation.isPending || removeImageMutation.isPending}
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            if (file) {
                              setUploadingPromptId(prompt.id)
                              setUploadProgress(0)
                              setUploadMessage(`Uploading image for "${prompt.title}"...`)
                              uploadImageMutation.mutate({ id: prompt.id, file })
                            }
                            e.target.value = ''
                          }}
                        />
                      </label>
                      <button
                        className="btn-secondary"
                        disabled={uploadingPromptId === prompt.id || removeImageMutation.isPending}
                        onClick={() => removeImageMutation.mutate(prompt.id)}
                      >
                        Remove Image
                      </button>
                      <button className="btn-secondary" disabled={uploadingPromptId === prompt.id} onClick={() => startEditPrompt(prompt)}>Edit</button>
                      <button className="btn-secondary" style={{ color: '#f87171' }} disabled={uploadingPromptId === prompt.id} onClick={() => { if (confirm('Delete this prompt?')) deletePromptMutation.mutate(prompt.id) }}>
                        Delete
                      </button>
                    </div>
                  </div>
                  {uploadingPromptId === prompt.id && (
                    <div style={{ marginTop: '10px' }}>
                      <div style={{ height: '8px', width: '100%', background: 'rgba(255,255,255,0.08)', borderRadius: '999px', overflow: 'hidden' }}>
                        <div
                          style={{
                            height: '100%',
                            width: `${uploadProgress}%`,
                            background: 'linear-gradient(90deg, #f59e0b, #f97316)',
                            transition: 'width 0.15s ease',
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {activeTab === 'categories' && (
        <section className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '14px' }}>Categories CRUD</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!categoryInput.trim()) return
              categoryMutation.mutate({ id: editingCategoryId, name: categoryInput.trim() })
            }}
            style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}
          >
            <input className="input-field" value={categoryInput} onChange={(e) => setCategoryInput(e.target.value)} placeholder="Category name" />
            <button className="btn-primary" type="submit">{editingCategoryId ? 'Update' : 'Add'}</button>
            {editingCategoryId && <button className="btn-ghost" type="button" onClick={() => { setEditingCategoryId(null); setCategoryInput('') }}>Cancel</button>}
          </form>
          <div style={{ display: 'grid', gap: '8px' }}>
            {categories.map((c) => (
              <div key={c.id} className="soft-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px' }}>
                <div style={{ color: '#e5e7eb' }}>{c.name}</div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn-secondary" onClick={() => { setEditingCategoryId(c.id); setCategoryInput(c.name) }}>Edit</button>
                  <button className="btn-secondary" style={{ color: '#f87171' }} onClick={() => { if (confirm('Delete this category?')) deleteCategoryMutation.mutate(c.id) }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'tags' && (
        <section className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '14px' }}>Tags CRUD</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!tagInput.trim()) return
              tagMutation.mutate({ id: editingTagId, name: tagInput.trim() })
            }}
            style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}
          >
            <input className="input-field" value={tagInput} onChange={(e) => setTagInput(e.target.value)} placeholder="Tag name" />
            <button className="btn-primary" type="submit">{editingTagId ? 'Update' : 'Add'}</button>
            {editingTagId && <button className="btn-ghost" type="button" onClick={() => { setEditingTagId(null); setTagInput('') }}>Cancel</button>}
          </form>
          <div style={{ display: 'grid', gap: '8px' }}>
            {tags.map((t) => (
              <div key={t.id} className="soft-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px' }}>
                <div style={{ color: '#e5e7eb' }}>{t.name}</div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn-secondary" onClick={() => { setEditingTagId(t.id); setTagInput(t.name) }}>Edit</button>
                  <button className="btn-secondary" style={{ color: '#f87171' }} onClick={() => { if (confirm('Delete this tag?')) deleteTagMutation.mutate(t.id) }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'collections' && (
        <>
          <section className="glass-card" style={{ padding: '20px', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '14px' }}>
              {editingCollectionId ? 'Edit Collection' : 'Create Collection'}
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                collectionMutation.mutate({ id: editingCollectionId, data: collectionForm })
              }}
              style={{ display: 'grid', gap: '10px' }}
            >
              <input className="input-field" placeholder="Collection name" value={collectionForm.name} onChange={(e) => setCollectionForm({ ...collectionForm, name: e.target.value })} required />
              <textarea className="input-field" rows={2} placeholder="Description" value={collectionForm.description} onChange={(e) => setCollectionForm({ ...collectionForm, description: e.target.value })} />
              <div>
                <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '8px' }}>Assign prompts</div>
                <div className="soft-panel" style={{ maxHeight: '180px', overflowY: 'auto' }}>
                  {prompts.map((p) => {
                    const checked = collectionForm.promptIds.includes(p.id)
                    return (
                      <label key={p.id} style={{ display: 'flex', gap: '8px', color: '#cbd5e1', fontSize: '12px', marginBottom: '6px' }}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            setCollectionForm((prev) => ({
                              ...prev,
                              promptIds: e.target.checked
                                ? [...prev.promptIds, p.id]
                                : prev.promptIds.filter((id) => id !== p.id),
                            }))
                          }}
                        />
                        {p.title}
                      </label>
                    )
                  })}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                {editingCollectionId && <button className="btn-ghost" type="button" onClick={() => { setEditingCollectionId(null); setCollectionForm(collectionInitial) }}>Cancel</button>}
                <button className="btn-primary" type="submit">{editingCollectionId ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </section>

          <section className="glass-card" style={{ padding: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '14px' }}>Manage Collections</h3>
            <div style={{ display: 'grid', gap: '8px' }}>
              {collections.map((c) => (
                <div key={c.id} className="soft-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px' }}>
                  <div>
                    <div style={{ color: '#fff', fontWeight: 700 }}>{c.name}</div>
                    <div style={{ fontSize: '12px', color: '#9ca3af' }}>{c.description || 'No description'}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn-secondary" onClick={() => startEditCollection(c)}>Edit</button>
                    <button className="btn-secondary" style={{ color: '#f87171' }} onClick={() => { if (confirm('Delete this collection?')) deleteCollectionMutation.mutate(c.id) }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}

function TabButton({ label, active, onClick }) {
  return (
    <button
      className={active ? 'btn-primary' : 'btn-secondary'}
      onClick={onClick}
      type="button"
      style={{ padding: '8px 14px' }}
    >
      {label}
    </button>
  )
}

function Stat({ label, value }) {
  return (
    <div className="soft-panel" style={{ padding: '14px' }}>
      <div style={{ fontSize: '12px', color: '#9ca3af' }}>{label}</div>
      <div style={{ fontSize: '24px', fontWeight: 800, color: '#fff' }}>{value}</div>
    </div>
  )
}
