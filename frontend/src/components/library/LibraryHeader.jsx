import { ArrowPathIcon } from '@heroicons/react/24/outline'
import SearchBar from '../SearchBar'

export default function LibraryHeader({
  searchStr,
  updateParam,
  sortField,
  setSortField,
  refetch,
  activeFilters = [],
  resultCount = 0,
}) {
  return (
    <header style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(10, 10, 15, 0.8)', backdropFilter: 'blur(10px)', zIndex: 10 }}>
      <div style={{ padding: '24px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ width: 'min(400px, 100%)', flex: '1 1 320px' }}>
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
      </div>
      <div style={{ padding: '0 40px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {activeFilters.map((f) => (
            <button key={f.key} className="filter-chip" onClick={f.onClear} type="button">
              {f.label} ✕
            </button>
          ))}
        </div>
        <div style={{ fontSize: '12px', color: '#9ca3af' }}>{resultCount} results</div>
      </div>
    </header>
  )
}
