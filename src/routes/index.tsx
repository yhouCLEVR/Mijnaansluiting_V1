import { createFileRoute, Link } from '@tanstack/react-router'
import { useAction } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { useState, useCallback } from 'react'
import type { AanvraagListItem } from '../../convex/lip/types'

export const Route = createFileRoute('/')({
  component: AanvragenList,
})

const STATUS_OPTIONS = ['', 'Nieuw', 'InBehandeling', 'Afgehandeld']

function AanvragenList() {
  const listAanvragen = useAction(api.lip.actions.listAanvragen.listAanvragen)

  const [items, setItems] = useState<AanvraagListItem[]>([])
  const [count, setCount] = useState<number | null>(null)
  const [skip, setSkip] = useState(0)
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const TAKE = 25

  const load = useCallback(async (newSkip: number) => {
    setLoading(true)
    setError(null)
    try {
      const res = await listAanvragen({
        skip: newSkip,
        take: TAKE,
        status: statusFilter || undefined,
      })
      setItems(res.items)
      setCount(res.count)
      setSkip(newSkip)
    } catch (e: any) {
      setError(e.message ?? 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [listAanvragen, statusFilter])

  return (
    <div>
      <h1 style={{ marginBottom: '1rem' }}>Aanvragen</h1>

      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', alignItems: 'center' }}>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          style={{ padding: '0.4rem 0.6rem', borderRadius: 4, border: '1px solid #d1d5db' }}
        >
          {STATUS_OPTIONS.map(s => (
            <option key={s} value={s}>{s || 'Alle statussen'}</option>
          ))}
        </select>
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
                <th style={th}>ID</th>
                <th style={th}>Status</th>
                <th style={th}>Ingediend</th>
                <th style={th}></th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.aanvraagId} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={td}>{item.aanvraagId}</td>
                  <td style={td}>
                    <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.15rem 0.5rem', borderRadius: 9999, fontSize: '0.75rem' }}>
                      {item.status}
                    </span>
                  </td>
                  <td style={td}>{new Date(item.submitted).toLocaleDateString('nl-NL')}</td>
                  <td style={td}>
                    <Link
                      to="/aanvraag/$id"
                      params={{ id: String(item.aanvraagId) }}
                      style={{ color: '#2563eb', textDecoration: 'none' }}
                    >
                      Open →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
            <button
              onClick={() => load(Math.max(0, skip - TAKE))}
              disabled={skip === 0 || loading}
              style={navBtn}
            >
              ← Vorige
            </button>
            <button
              onClick={() => load(skip + TAKE)}
              disabled={count !== null && skip + TAKE >= count || loading}
              style={navBtn}
            >
              Volgende →
            </button>
          </div>
        </>
      )}

      {!loading && items.length === 0 && count === null && (
        <p style={{ color: '#9ca3af' }}>Klik op "Ophalen" om aanvragen te laden.</p>
      )}
      {!loading && items.length === 0 && count !== null && (
        <p style={{ color: '#9ca3af' }}>Geen aanvragen gevonden.</p>
      )}
    </div>
  )
}

const th: React.CSSProperties = { padding: '0.5rem 0.75rem', fontWeight: 600, borderBottom: '2px solid #e5e7eb' }
const td: React.CSSProperties = { padding: '0.5rem 0.75rem' }
const navBtn: React.CSSProperties = { padding: '0.35rem 0.75rem', borderRadius: 4, border: '1px solid #d1d5db', cursor: 'pointer', background: '#fff' }
