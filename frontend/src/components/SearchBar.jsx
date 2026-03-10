import { useState } from 'react'
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'

export default function SearchBar({ value, onChange, placeholder = 'Search prompts...' }) {
  return (
    <div style={{ position: 'relative' }}>
      <MagnifyingGlassIcon style={{
        position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)',
        width: '16px', height: '16px', color: '#525270', pointerEvents: 'none',
      }} />
      <input
        className="input-field"
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{ paddingLeft: '38px', paddingRight: value ? '36px' : '14px' }}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          style={{
            position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)',
            background: 'none', border: 'none', cursor: 'pointer', color: '#525270', padding: '2px',
          }}
        >
          <XMarkIcon style={{ width: '14px', height: '14px' }} />
        </button>
      )}
    </div>
  )
}
