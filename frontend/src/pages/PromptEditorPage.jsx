import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getPrompt, createPrompt, updatePrompt, getCategories, getTags, createTag } from '../services/api'
import EditorHeader from '../components/editor/EditorHeader'
import EditorBasics from '../components/editor/EditorBasics'
import EditorTags from '../components/editor/EditorTags'
import EditorPreview from '../components/editor/EditorPreview'
import EditorNotes from '../components/editor/EditorNotes'
import EditorFooter from '../components/editor/EditorFooter'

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

  return (
    <div className="page-shell" style={{ maxWidth: '900px', margin: '0 auto' }}>
      <EditorHeader isEdit={isEdit} formData={formData} onBack={() => navigate(-1)} />

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <EditorBasics formData={formData} setFormData={setFormData} categories={categories} />
        <EditorTags
          formData={formData}
          setFormData={setFormData}
          existingTags={existingTags}
          newTagName={newTagName}
          setNewTagName={setNewTagName}
          addTagMutate={addTagMutate}
        />
        <EditorPreview formData={formData} />
        <EditorNotes formData={formData} setFormData={setFormData} />
        <EditorFooter isEdit={isEdit} isPending={isPending} onCancel={() => navigate(-1)} />
      </form>
    </div>
  )
}
