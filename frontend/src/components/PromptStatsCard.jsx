import {
  Square3Stack3DIcon,
  SparklesIcon,
  HeartIcon,
  TagIcon,
} from '@heroicons/react/24/outline'

const iconMap = {
  prompts: Square3Stack3DIcon,
  stars: SparklesIcon,
  favorites: HeartIcon,
  tags: TagIcon,
}

const colorMap = {
  prompts: '#7c3aed',
  stars: '#f59e0b',
  favorites: '#f43f5e',
  tags: '#10b981',
}

export default function PromptStatsCard({ type, label, value }) {
  const Icon = iconMap[type] || Square3Stack3DIcon
  const color = colorMap[type] || '#7c3aed'

  return (
    <div className="stats-card fade-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{
          width: '48px', height: '48px',
          background: `${color}15`,
          borderRadius: '12px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: color,
        }}>
          <Icon style={{ width: '24px', height: '24px' }} />
        </div>
        <div>
          <div style={{ fontSize: '12px', color: '#6b7280', fontWeight: 500, marginBottom: '2px' }}>{label}</div>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#e2e2f0' }}>{value}</div>
        </div>
      </div>
      {/* Decorative background circle */}
      <div style={{
        position: 'absolute', right: '-10px', bottom: '-10px',
        width: '80px', height: '80px',
        background: `${color}05`,
        borderRadius: '50%',
      }} />
    </div>
  )
}
