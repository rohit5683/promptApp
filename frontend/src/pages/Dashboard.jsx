import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { SparklesIcon, PlusIcon, BoltIcon, HeartIcon } from '@heroicons/react/24/outline'
import { getPrompts, getCategories, getTags, getCollections } from '../services/api'
import PromptCard from '../components/PromptCard'
import PromptStatsCard from '../components/PromptStatsCard'
import PromptCollectionCard from '../components/PromptCollectionCard'

export default function Dashboard() {
  const { data: prompts = [] } = useQuery({ queryKey: ['prompts'], queryFn: () => getPrompts() })
  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: getCategories })
  const { data: tags = [] } = useQuery({ queryKey: ['tags'], queryFn: getTags })
  const { data: collections = [] } = useQuery({ queryKey: ['collections'], queryFn: getCollections })

  const recentPrompts = prompts.slice(0, 4)
  const favoritePrompts = prompts.filter(p => p.isFavorite).slice(0, 4)

  return (
    <div style={{ padding: '40px' }}>
      {/* Header */}
      <header style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
            Welcome back, <span style={{ color: '#8b5cf6' }}>Creator</span>
          </h1>
          <p style={{ color: '#6b7280', fontSize: '15px' }}>
            Discover and manage your curated AI image prompts library.
          </p>
        </div>
        <Link to="/editor" className="btn-primary">
          <PlusIcon style={{ width: '18px', height: '18px' }} />
          Create New Prompt
        </Link>
      </header>

      {/* Stats Grid */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '24px', marginBottom: '48px'
      }}>
        <PromptStatsCard type="prompts" label="Total Prompts" value={prompts.length} />
        <PromptStatsCard type="favorites" label="Favorites" value={prompts.filter(p => p.isFavorite).length} />
        <PromptStatsCard type="stars" label="Avg Rating" value="4.8" />
        <PromptStatsCard type="tags" label="Global Tags" value={tags.length} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
        {/* Left Column: Recent & Favorites */}
        <section>
          <div style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#e2e2f0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <SparklesIcon style={{ width: '20px', height: '20px', color: '#a855f7' }} />
                Recently Added
              </h2>
              <Link to="/library" style={{ fontSize: '13px', color: '#8b5cf6', fontWeight: 600, textDecoration: 'none' }}>View All</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {recentPrompts.map(prompt => (
                <PromptCard key={prompt.id} prompt={prompt} />
              ))}
            </div>
          </div>

          <div>
             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#e2e2f0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <HeartIcon style={{ width: '20px', height: '20px', color: '#f43f5e' }} />
                Your Favorites
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {favoritePrompts.map(prompt => (
                <PromptCard key={prompt.id} prompt={prompt} />
              ))}
            </div>
          </div>
        </section>

        {/* Right Column: Collections & Popular Tags */}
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
      </div>
    </div>
  )
}
