import { ArrowLeftIcon } from '@heroicons/react/24/outline'

export default function EditorHeader({ isEdit, formData, onBack }) {
  return (
    <header style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '20px' }}>
      <button className="btn-ghost" onClick={onBack} style={{ padding: '8px' }}>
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
  )
}
