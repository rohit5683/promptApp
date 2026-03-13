import { RectangleGroupIcon } from '@heroicons/react/24/outline'
import PromptCard from '../PromptCard'

export default function LibraryGrid({ isLoading, prompts }) {
  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '40px' }}>
      {isLoading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className="prompt-card shimmer" style={{ height: '220px' }} />
          ))}
        </div>
      ) : prompts.length === 0 ? (
        <div style={{ height: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#525270' }}>
          <RectangleGroupIcon style={{ width: '64px', height: '64px', marginBottom: '20px', opacity: 0.1 }} />
          <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#e2e2f0', marginBottom: '8px' }}>No prompts found</h3>
          <p>Try adjusting your filters or search terms.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {prompts.map(prompt => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </div>
      )}
    </div>
  )
}
