export default function TagBadge({ tag, selected, onClick }) {
  return (
    <span
      className="tag-badge"
      onClick={onClick}
      style={{
        cursor: onClick ? 'pointer' : 'default',
        background: selected ? 'rgba(124, 58, 237, 0.35)' : undefined,
        borderColor: selected ? 'rgba(124, 58, 237, 0.6)' : undefined,
        color: selected ? '#ddd6fe' : undefined,
      }}
    >
      {tag.name}
      {tag._count && <span style={{ marginLeft: '5px', opacity: 0.6 }}>{tag._count.prompts}</span>}
    </span>
  )
}
