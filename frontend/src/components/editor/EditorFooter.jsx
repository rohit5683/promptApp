import { SparklesIcon } from '@heroicons/react/24/outline'

export default function EditorFooter({ isEdit, isPending, onCancel }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '16px', marginBottom: '60px' }}>
      <button type="button" className="btn-ghost" onClick={onCancel}>Cancel</button>
      <button type="submit" className="btn-primary" disabled={isPending} style={{ padding: '12px 32px' }}>
        <SparklesIcon style={{ width: '18px', height: '18px' }} />
        {isEdit ? 'Update Changes' : 'Save Prompt'}
      </button>
    </div>
  )
}
