import { createFileRoute } from '@tanstack/react-router'
import { useAction } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { useState, useCallback } from 'react'
import type { StatusenItem } from '../../convex/lip/types'

export const Route = createFileRoute('/statussen')({
  component: StatussenView,
})

function StatussenView() {
  const listStatussen = useAction(api.lip.actions.listStatussen.listStatussen)

  const [items, setItems] = useState<StatusenItem[]>([])
  const [count, setCount] = useState<number | null>(null)
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const LIMIT = 25

  const load = useCallback(async (newOffset: number) => {
    setLoading(true)
    setError(null)
    try {
      const res = await listStatussen({ offset: newOffset, limit: LIMIT })
      setItems(res.items)
      setCount(res.count)
      setOffset(newOffset)
    } catch (e: any) {
      setError(e.message ?? 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [listStatussen])

  return (
    <div>
      <h1 style={{ marginBottom: '1rem' }}>Statussen</h1>

      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', alignItems: 'center' }}>
        <button
          onClick={() => load(0)}
          disabled={loading}
          style={{ padding: '0.4rem 1rem', borderRadius: 4, background: '#2563eb', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          {loading ? 'Laden…' : 'Ophalen'}
        </button>
        {count !== null && (
          <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>{count} totaal</span>
        )}
      </div>

      {error && (
        <div style={{ background: '#fef2f2', color: '#dc2626', padding: '0.75rem', borderRadius: 4, marginBottom: '1rem' }}>
          {error}
        </div>
      )}

      {items.length > 0 && (
        <>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ background: '#f9fafb', textAlign: 'left' }}>
                <th style={th}>Aanvraag ID</th>
                <th style={th}>Object ID</th>
                <th style={th}>Discipline ID</th>
                <th style={th}>Status</th>
                <th style={th}>Gewijzigd</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={td}>{item.aanvraagId}</td>
                  <td style={td}>{item.objectId}</td>
                  <td style={td}>{item.disciplineId}</td>
                  <td style={td}>
                    <span style={{ background: '#dcfce7', color: '#15803d', padding: '0.15rem 0.5rem', borderRadius: 9999, fontSize: '0.75rem' }}>
                      {item.status}
                    </span>
                  </td>
                  <td style={td}>{new Date(item.lastModified).toLocaleDateString('nl-NL')}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
            <button onClick={() => load(Math.max(0, offset - LIMIT))} disabled={offset === 0 || loading} style={navBtn}>
              ← Vorige
            </button>
            <button onClick={() => load(offset + LIMIT)} disabled={count !== null && offset + LIMIT >= count || loading} style={navBtn}>
              Volgende →
            </button>
          </div>
        </>
      )}

      {!loading && items.length === 0 && count === null && (
        <p style={{ color: '#9ca3af' }}>Klik op "Ophalen" om statussen te laden.</p>
      )}
    </div>
  )
}

const th: React.CSSProperties = { padding: '0.5rem 0.75rem', fontWeight: 600, borderBottom: '2px solid #e5e7eb' }
const td: React.CSSProperties = { padding: '0.5rem 0.75rem' }
const navBtn: React.CSSProperties = { padding: '0.35rem 0.75rem', borderRadius: 4, border: '1px solid #d1d5db', cursor: 'pointer', background: '#fff' }
