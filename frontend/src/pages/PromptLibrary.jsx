import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams as useRouteParams } from 'react-router-dom'
import { getPrompts, getCategories, getTags } from '../services/api'
import LibrarySidebar from '../components/library/LibrarySidebar'
import LibraryHeader from '../components/library/LibraryHeader'
import LibraryGrid from '../components/library/LibraryGrid'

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
  const categoryName = categories.find((c) => c.id === catFilter)?.name
  const tagName = tags.find((t) => t.id === tagFilter)?.name
  const activeFilters = [
    catFilter ? { key: 'category', label: `Category: ${categoryName || 'Selected'}`, onClear: () => updateParam('categoryId', null) } : null,
    tagFilter ? { key: 'tag', label: `Tag: ${tagName || 'Selected'}`, onClear: () => updateParam('tagId', null) } : null,
    favFilter ? { key: 'favorite', label: 'Favorites', onClear: () => updateParam('favorite', null) } : null,
    searchStr ? { key: 'search', label: `Search: ${searchStr}`, onClear: () => updateParam('search', null) } : null,
  ].filter(Boolean)

  return (
    <div className="library-shell" style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <LibrarySidebar
        catFilter={catFilter}
        tagFilter={tagFilter}
        favFilter={favFilter}
        searchStr={searchStr}
        categories={categories}
        tags={tags}
        updateParam={updateParam}
        clearFilters={clearFilters}
      />

      {/* Grid Content */}
      <div className="library-main" style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <LibraryHeader
          searchStr={searchStr}
          updateParam={updateParam}
          sortField={sortField}
          setSortField={setSortField}
          refetch={refetch}
          activeFilters={activeFilters}
          resultCount={prompts.length}
        />
        <LibraryGrid isLoading={isLoading} prompts={prompts} />
      </div>
    </div>
  )
}
