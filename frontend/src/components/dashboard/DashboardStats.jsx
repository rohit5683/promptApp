import PromptStatsCard from '../PromptStatsCard'

export default function DashboardStats({ prompts, tags }) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '24px', marginBottom: '48px'
    }}>
      <PromptStatsCard type="prompts" label="Total Prompts" value={prompts.length} />
      <PromptStatsCard type="favorites" label="Favorites" value={prompts.filter(p => p.isFavorite).length} />
      <PromptStatsCard type="stars" label="Avg Rating" value="4.8" />
      <PromptStatsCard type="tags" label="Global Tags" value={tags.length} />
    </div>
  )
}
