import { Link } from 'react-router-dom'
import { SparklesIcon, HeartIcon } from '@heroicons/react/24/outline'
import PromptCard from '../PromptCard'

export default function DashboardPromptSection({ recentPrompts, favoritePrompts }) {
  return (
    <section>
      <div style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#e2e2f0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <SparklesIcon style={{ width: '20px', height: '20px', color: '#a855f7' }} />
            Recently Added
          </h2>
          <Link to="/library" style={{ fontSize: '13px', color: '#8b5cf6', fontWeight: 600, textDecoration: 'none' }}>View All</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {favoritePrompts.map(prompt => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </div>
      </div>
    </section>
  )
}
