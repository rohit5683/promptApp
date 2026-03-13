import { useQuery } from '@tanstack/react-query'
import { getPrompts, getCategories, getTags, getCollections } from '../services/api'
import DashboardHeader from '../components/dashboard/DashboardHeader'
import DashboardStats from '../components/dashboard/DashboardStats'
import DashboardPromptSection from '../components/dashboard/DashboardPromptSection'
import DashboardSidebar from '../components/dashboard/DashboardSidebar'

export default function Dashboard() {
  const { data: prompts = [] } = useQuery({ queryKey: ['prompts'], queryFn: () => getPrompts() })
  const { data: categories = [] } = useQuery({ queryKey: ['categories'], queryFn: getCategories })
  const { data: tags = [] } = useQuery({ queryKey: ['tags'], queryFn: getTags })
  const { data: collections = [] } = useQuery({ queryKey: ['collections'], queryFn: getCollections })

  const recentPrompts = prompts.slice(0, 4)
  const favoritePrompts = prompts.filter(p => p.isFavorite).slice(0, 4)

  return (
    <div className="page-shell">
      <DashboardHeader />
      <DashboardStats prompts={prompts} tags={tags} />

      <div className="responsive-main-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '40px' }}>
        <DashboardPromptSection recentPrompts={recentPrompts} favoritePrompts={favoritePrompts} />
        <DashboardSidebar collections={collections} tags={tags} />
      </div>
    </div>
  )
}
