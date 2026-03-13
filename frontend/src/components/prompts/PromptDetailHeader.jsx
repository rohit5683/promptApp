import { ArrowLeftIcon, HeartIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid'

export default function PromptDetailHeader({ prompt, onBack, onFavorite, onEdit, onDelete, canManage }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
      <button className="btn-ghost" onClick={onBack} style={{ gap: '10px' }}>
        <ArrowLeftIcon style={{ width: '16px', height: '16px' }} />
        Back
      </button>
      {canManage && <div style={{ display: 'flex', gap: '12px' }}>
        <button className="btn-secondary" onClick={onFavorite} style={{ minWidth: '120px' }}>
          {prompt.isFavorite
            ? <><HeartSolid style={{ width: '18px', height: '18px', color: '#f43f5e' }} /> Liked</>
            : <><HeartIcon style={{ width: '18px', height: '18px' }} /> Favorite</>}
        </button>
        <button className="btn-secondary" onClick={onEdit}>
          <PencilSquareIcon style={{ width: '18px', height: '18px' }} />
          Edit
        </button>
        <button
          className="btn-secondary"
          style={{ color: '#f43f5e', borderColor: 'rgba(244, 63, 94, 0.2)' }}
          onClick={onDelete}
        >
          <TrashIcon style={{ width: '18px', height: '18px' }} />
        </button>
      </div>}
    </div>
  )
}
