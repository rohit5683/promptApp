import { Link } from 'react-router-dom'
import PromptCollectionCard from '../PromptCollectionCard'

export default function DashboardSidebar({ collections, tags }) {
  return (
    <aside>
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#e2e2f0', marginBottom: '20px' }}>Featured Collections</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {collections.slice(0, 3).map(col => (
            <PromptCollectionCard key={col.id} collection={col} />
          ))}
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#e2e2f0', marginBottom: '20px' }}>Popular Tags</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {tags.slice(0, 15).map(tag => (
            <Link
              key={tag.id}
              to={`/library?tagId=${tag.id}`}
              className="tag-badge"
              style={{ textDecoration: 'none', padding: '6px 12px' }}
            >
              {tag.name}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  )
}
