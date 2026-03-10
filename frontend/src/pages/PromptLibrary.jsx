import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams as useRouteParams } from 'react-router-dom'
import {
  AdjustmentsHorizontalIcon,
  TagIcon,
  RectangleGroupIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline'
import { getPrompts, getCategories, getTags } from '../services/api'
import PromptCard from '../components/PromptCard'
import SearchBar from '../components/SearchBar'
import TagBadge from '../components/TagBadge'

export default function PromptLibrary() {
  const [searchParams, setSearchParams] = useRouteParams()
  const searchStr = searchParams.get('search') || ''
  const catFilter = searchParams.get('categoryId') || ''
  const tagFilter = searchParams.get('tagId') || ''
  const favFilter = searchParams.get('favorite') === 'true'
  const [sortField, setSortField] = useState('newest')

  const { data: prompts = [], isLoading, refetch } = useQuery({
    queryKey: ['prompts', searchStr, catFilter, tagFilter, favFilter, sortField],
    queryFn: () => getPrompts({
      search: searchStr,
      categoryId: catFilter,
      tagId: tagFilter,
      favorite: favFilter,
      sort: sortField === 'rating' ? 'rating' : sortField === 'usage' ? 'usage' : 'newest'
    })
  })

  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: getCategories })
  const { data: tags = [] } = useQuery({ queryKey: ['tags'], queryFn: getTags })

  const updateParam = (key, value) => {
    const newParams = new URLSearchParams(searchParams)
    if (value) newParams.set(key, value)
    else newParams.delete(key)
    setSearchParams(newParams)
  }

  const clearFilters = () => setSearchParams({})

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar Filters */}
      <aside style={{
        width: '280px', flexShrink: 0,
        background: 'rgba(22, 22, 31, 0.4)',
        borderRight: '1px solid rgba(255,255,255,0.05)',
        padding: '32px 24px',
        overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AdjustmentsHorizontalIcon style={{ width: '20px', height: '20px', color: '#8b5cf6' }} />
            Filters
          </h2>
          {(catFilter || tagFilter || favFilter || searchStr) && (
            <button
              onClick={clearFilters}
              style={{ fontSize: '12px', color: '#6b7280', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              Clear all
            </button>
          )}
        </div>

        {/* Favorites Toggle */}
        <div
          onClick={() => updateParam('favorite', favFilter ? null : 'true')}
          style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '12px', borderRadius: '12px',
            background: favFilter ? 'rgba(244, 63, 94, 0.1)' : 'rgba(255,255,255,0.03)',
            border: `1px solid ${favFilter ? 'rgba(244, 63, 94, 0.2)' : 'rgba(255,255,255,0.05)'}`,
            cursor: 'pointer', marginBottom: '24px', transition: 'all 0.2s'
          }}
        >
          <div style={{
            width: '10px', height: '10px', borderRadius: '50%',
            background: favFilter ? '#f43f5e' : '#3d3d55'
          }} />
          <span style={{ fontSize: '14px', fontWeight: 500, color: favFilter ? '#f43f5e' : '#9ca3af' }}>Favorites Only</span>
        </div>

        {/* Categories */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: '#3d3d55', textTransform: 'uppercase', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <RectangleGroupIcon style={{ width: '14px', height: '14px' }} />
            Categories
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <button
              onClick={() => updateParam('categoryId', null)}
              className={`nav-item ${!catFilter ? 'active' : ''}`}
              style={{ border: 'none', textAlign: 'left', width: '100%', padding: '8px 12px' }}
            >
              All Categories
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => updateParam('categoryId', cat.id)}
                className={`nav-item ${catFilter == cat.id ? 'active' : ''}`}
                style={{ border: 'none', textAlign: 'left', width: '100%', padding: '8px 12px', justifyContent: 'space-between' }}
              >
                {cat.name}
                <span style={{ opacity: 0.5, fontSize: '11px' }}>{cat._count?.prompts}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div>
           <div style={{ fontSize: '11px', fontWeight: 600, color: '#3d3d55', textTransform: 'uppercase', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <TagIcon style={{ width: '14px', height: '14px' }} />
            Popular Tags
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {tags.map(tag => (
              <TagBadge
                key={tag.id}
                tag={tag}
                selected={tagFilter == tag.id}
                onClick={() => updateParam('tagId', tagFilter == tag.id ? null : tag.id)}
              />
            ))}
          </div>
        </div>
      </aside>

      {/* Grid Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Top Header/Search bar */}
        <header style={{
          padding: '24px 40px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'rgba(10, 10, 15, 0.8)',
          backdropFilter: 'blur(10px)',
          zIndex: 10
        }}>
          <div style={{ width: '400px' }}>
            <SearchBar
              value={searchStr}
              onChange={val => updateParam('search', val)}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '13px', color: '#525270' }}>Sort by:</span>
              <select
                className="input-field"
                value={sortField}
                onChange={e => setSortField(e.target.value)}
                style={{ width: '140px', padding: '6px 10px' }}
              >
                <option value="newest">Newest</option>
                <option value="rating">Top Rated</option>
                <option value="usage">Most Used</option>
              </select>
            </div>
            <button
              onClick={() => refetch()}
              className="btn-ghost"
              style={{ padding: '8px' }}
              title="Refresh results"
            >
              <ArrowPathIcon style={{ width: '18px', height: '18px' }} />
            </button>
          </div>
        </header>

        {/* Grid */}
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
      </div>
    </div>
  )
}
