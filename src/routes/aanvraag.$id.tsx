import { createFileRoute } from '@tanstack/react-router'
import { useAction } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { useState, useEffect } from 'react'
import { useForm } from '@tanstack/react-form'
import type { Aanvraag, StatusUpdate, TrackAndTraceStatusCode } from '../../convex/lip/types'

export const Route = createFileRoute('/aanvraag/$id')({
  component: AanvraagDetail,
})

const STATUS_CODES: TrackAndTraceStatusCode[] = [
  '3a', '3b', '3c', '4', '4.1', '5', '8', '8.1', '8.2',
  '9.1', '9.2', '9.3', '9.4', '9.5', '9.6',
]

function AanvraagDetail() {
  const { id } = Route.useParams()
  const aanvraagId = Number(id)

  const getAanvraag = useAction(api.lip.actions.getAanvraag.getAanvraag)
  const updateStatus = useAction(api.lip.actions.updateStatus.updateStatus)

  const [aanvraag, setAanvraag] = useState<Aanvraag | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [patchSuccess, setPatchSuccess] = useState(false)
  const [patchError, setPatchError] = useState<string | null>(null)

  useEffect(() => {
    getAanvraag({ aanvraagId })
      .then(setAanvraag)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [aanvraagId])

  const form = useForm({
    defaultValues: {
      disciplineId: 0,
      objectId: 0,
      status: '4' as TrackAndTraceStatusCode,
      additioneleMelding: '',
      isCorrectie: false,
      notificatieOnderdrukken: false,
    },
    onSubmit: async ({ value }) => {
      setPatchError(null)
      setPatchSuccess(false)
      const update: StatusUpdate = {
        disciplineId: value.disciplineId,
        objectId: value.objectId,
        status: value.status,
        additioneleMelding: value.additioneleMelding || null,
        isCorrectie: value.isCorrectie,
        notificatieOnderdrukken: value.notificatieOnderdrukken,
      }
      try {
        await updateStatus({ aanvraagId, updates: [update] })
        setPatchSuccess(true)
      } catch (e: any) {
        setPatchError(e.message)
      }
    },
  })

  if (loading) return <p>Laden…</p>
  if (error) return <div style={{ color: '#dc2626' }}>{error}</div>
  if (!aanvraag) return null

  return (
    <div style={{ maxWidth: 800 }}>
      <h1 style={{ marginBottom: '0.25rem' }}>Aanvraag #{aanvraag.aanvraagId}</h1>
      <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.15rem 0.5rem', borderRadius: 9999, fontSize: '0.8rem' }}>
        {aanvraag.status}
      </span>

      <section style={section}>
        <h2 style={h2}>Algemeen</h2>
        <dl style={dl}>
          <Row label="Aanmaakdatum" value={fmt(aanvraag.aanmaakDatum)} />
          <Row label="Wensdatum" value={aanvraag.wensdatum ? fmt(aanvraag.wensdatum) : '—'} />
          <Row label="Disciplines" value={aanvraag.disciplines} />
          <Row label="Bijlagen" value={String(aanvraag.aantalBijlagen)} />
          {aanvraag.opmerkingKlant && <Row label="Opmerking klant" value={aanvraag.opmerkingKlant} />}
        </dl>
      </section>

      {aanvraag.aansluitObjecten.length > 0 && (
        <section style={section}>
          <h2 style={h2}>Aansluitobjecten</h2>
          {aanvraag.aansluitObjecten.map(obj => (
            <div key={obj.objectId} style={{ marginBottom: '1rem', padding: '0.75rem', background: '#f9fafb', borderRadius: 6 }}>
              <strong>Object {obj.objectId}</strong> — {obj.objectType}
              {obj.adres && (
                <p style={{ margin: '0.25rem 0 0', color: '#6b7280', fontSize: '0.85rem' }}>
                  {obj.adres.straat} {obj.adres.huisnummer}, {obj.adres.postcode} {obj.adres.plaats}
                </p>
              )}
              {obj.producten.length > 0 && (
                <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {obj.producten.map(p => (
                    <span key={p.disciplineId} style={{ background: '#dbeafe', color: '#1d4ed8', padding: '0.1rem 0.5rem', borderRadius: 9999, fontSize: '0.75rem' }}>
                      {p.disciplineCode} — {p.dienstCode}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      <section style={section}>
        <h2 style={h2}>Status bijwerken</h2>
        <form
          onSubmit={e => { e.preventDefault(); form.handleSubmit() }}
          style={{ display: 'grid', gap: '0.75rem', maxWidth: 420 }}
        >
          <form.Field name="objectId">
            {f => (
              <label style={labelStyle}>
                Object ID
                <input type="number" value={f.state.value} onChange={e => f.handleChange(Number(e.target.value))} style={input} />
              </label>
            )}
          </form.Field>
          <form.Field name="disciplineId">
            {f => (
              <label style={labelStyle}>
                Discipline ID
                <input type="number" value={f.state.value} onChange={e => f.handleChange(Number(e.target.value))} style={input} />
              </label>
            )}
          </form.Field>
          <form.Field name="status">
            {f => (
              <label style={labelStyle}>
                Status
                <select value={f.state.value} onChange={e => f.handleChange(e.target.value as TrackAndTraceStatusCode)} style={input}>
                  {STATUS_CODES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
            )}
          </form.Field>
          <form.Field name="additioneleMelding">
            {f => (
              <label style={labelStyle}>
                Additionele melding
                <input value={f.state.value} onChange={e => f.handleChange(e.target.value)} maxLength={256} style={input} />
              </label>
            )}
          </form.Field>
          <form.Field name="isCorrectie">
            {f => (
              <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={f.state.value} onChange={e => f.handleChange(e.target.checked)} />
                Is correctie
              </label>
            )}
          </form.Field>
          <form.Field name="notificatieOnderdrukken">
            {f => (
              <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={f.state.value} onChange={e => f.handleChange(e.target.checked)} />
                Notificatie onderdrukken
              </label>
            )}
          </form.Field>

          <button type="submit" style={{ padding: '0.5rem 1rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
            Status bijwerken
          </button>

          {patchSuccess && <p style={{ color: '#16a34a' }}>Status bijgewerkt.</p>}
          {patchError && <p style={{ color: '#dc2626' }}>{patchError}</p>}
        </form>
      </section>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt style={{ fontWeight: 600, color: '#374151' }}>{label}</dt>
      <dd style={{ margin: 0, color: '#6b7280' }}>{value}</dd>
    </>
  )
}

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('nl-NL')
}

const section: React.CSSProperties = { marginTop: '1.5rem' }
const h2: React.CSSProperties = { fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', color: '#111827' }
const dl: React.CSSProperties = { display: 'grid', gridTemplateColumns: '160px 1fr', rowGap: '0.35rem' }
const labelStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }
const input: React.CSSProperties = { padding: '0.4rem 0.6rem', borderRadius: 4, border: '1px solid #d1d5db', fontSize: '0.875rem' }
