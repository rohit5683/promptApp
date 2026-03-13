import { InformationCircleIcon } from '@heroicons/react/24/outline'

export default function EditorNotes({ formData, setFormData }) {
  return (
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
  )
}
