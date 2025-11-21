import React from 'react'

type UserCardProps = {
  name: string
  role: string
  status: 'active' | 'inactive'
  avatarUrl: string
  layout?: 'compact' | 'full'
}

export default function UserCard({ name, role, status, avatarUrl, layout = 'full' }: UserCardProps) {
  const isCompact = layout === 'compact'
  const statusColor = status === 'active' ? '#16a34a' : '#dc2626'

  return (
    <article
      data-testid="user-card"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: isCompact ? 'center' : 'flex-start',
        flexDirection: isCompact ? 'column' : 'row',
        gap: isCompact ? 8 : 20,
        padding: isCompact ? 12 : 20,
        border: isCompact ? '1px solid #eef2f7' : '1px solid #d1d5db',
        borderRadius: isCompact ? 14 : 16,
        background: isCompact ? '#f9fafb' : '#ffffff',
        boxShadow: isCompact ? 'none' : '0 6px 12px rgba(17,24,39,0.06)',
        width: '100%',
      }}
    >
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <img
          src={avatarUrl}
          alt={`${name} avatar`}
          style={{
            width: isCompact ? 44 : 64,
            height: isCompact ? 44 : 64,
            borderRadius: '50%',
            objectFit: 'cover',
            flexShrink: 0,
            boxShadow: isCompact ? '0 0 0 2px #e5e7eb' : '0 0 0 3px #ffffff',
            border: isCompact ? '2px solid #ffffff' : 'none',
          }}
        />
        {isCompact && (
          <span
            style={{
              position: 'absolute',
              right: -2,
              bottom: -2,
              width: 12,
              height: 12,
              borderRadius: 999,
              background: statusColor,
              boxShadow: '0 0 0 2px #ffffff',
            }}
          />
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0, textAlign: isCompact ? 'center' : 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: isCompact ? 6 : 10, justifyContent: isCompact ? 'center' : 'flex-start', flexWrap: 'wrap' }}>
          <h3 style={{ margin: 0, fontSize: isCompact ? 13 : 18, fontWeight: 700, color: '#111827' }}>{name}</h3>
          {!isCompact && (
            <span
              aria-label={`status-${status}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '4px 10px',
                borderRadius: 999,
                background: '#f3f4f6',
                fontSize: 12,
                color: '#374151',
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  background: statusColor,
                  display: 'inline-block',
                }}
              />
              {status}
            </span>
          )}
        </div>
        <p style={{ margin: isCompact ? '6px 0 0' : '6px 0 0', fontSize: isCompact ? 11 : 14, color: isCompact ? '#6b7280' : '#4b5563' }}>{role}</p>
      </div>
    </article>
  )
}