import { useQuery } from '@tanstack/react-query'
import {
  FolderIcon,
  PlusIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'
import { getCollections } from '../services/api'
import PromptCollectionCard from '../components/PromptCollectionCard'

export default function Collections() {
  const { data: collections = [], isLoading } = useQuery({
    queryKey: ['collections'],
    queryFn: getCollections
  })

  return (
    <div style={{ padding: '40px' }}>
      <header style={{ marginBottom: '48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>Your Collections</h1>
          <p style={{ color: '#6b7280', fontSize: '16px' }}>Organize your prompts into curated groups and projects.</p>
        </div>
        <button className="btn-primary" onClick={() => alert('Add collection feature coming soon!')}>
          <PlusIcon style={{ width: '18px', height: '18px' }} />
          New Collection
        </button>
      </header>

      {isLoading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '32px' }}>
           {[...Array(3)].map((_, i) => (
             <div key={i} className="stats-card shimmer" style={{ height: '200px' }} />
           ))}
        </div>
      ) : collections.length === 0 ? (
        <div style={{ height: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#525270' }}>
          <FolderIcon style={{ width: '80px', height: '80px', marginBottom: '24px', opacity: 0.1 }} />
          <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#e2e2f0', marginBottom: '12px' }}>No Collections Yet</h3>
          <p style={{ marginBottom: '24px' }}>Create your first project collection to keep things organized.</p>
          <button className="btn-secondary" onClick={() => alert('Coming soon!')}>Create Collection</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '32px' }}>
          {collections.map(col => (
            <PromptCollectionCard key={col.id} collection={col} />
          ))}
        </div>
      )}

      {/* Aesthetic empty state cards */}
      <div style={{ marginTop: '64px', paddingTop: '64px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
         <h2 style={{ fontSize: '14px', fontWeight: 700, color: '#3d3d55', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '24px' }}>Recommended Styles</h2>
         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {['Cyberpunk Night', 'Vintage Film', 'Isometric Art', 'Vivid Landscapes'].map(style => (
               <div key={style} className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '12px', opacity: 0.5 }}>
                  <SparklesIcon style={{ width: '20px', height: '20px', color: '#8b5cf6' }} />
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>{style}</span>
               </div>
            ))}
         </div>
      </div>
    </div>
  )
}
