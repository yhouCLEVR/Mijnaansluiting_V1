import { getLipConfig } from './config'
import { getValidToken } from './_auth'

export interface LipRequestOptions {
  method?: 'GET' | 'POST' | 'PATCH'
  path: string           // e.g. '/aanvraag' or '/aanvraag/123'
  service?: 'aanvraag' | 'bijlage'
  query?: Record<string, string | number | undefined>
  body?: unknown
  ctx: {
    runQuery: (fn: any, args?: any) => Promise<any>
    runMutation: (fn: any, args?: any) => Promise<any>
  }
}

export async function lipRequest<T>({
  method = 'GET',
  path,
  service = 'aanvraag',
  query,
  body,
  ctx,
}: LipRequestOptions): Promise<T> {
  const config = getLipConfig()
  const token = await getValidToken(ctx)

  const base = `${config.baseUrl}/${service}`
  const url = new URL(`${base}${path}`)

  // netbeheerderCode is always injected
  url.searchParams.set('netbeheerderCode', config.netbeheerderCode)

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value))
      }
    }
  }

  const res = await fetch(url.toString(), {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  })

  if (res.status === 204) return undefined as T

  const text = await res.text()

  if (!res.ok) {
    throw new Error(`LIP API error ${res.status} ${method} ${path}: ${text}`)
  }

  return text ? (JSON.parse(text) as T) : (undefined as T)
}
