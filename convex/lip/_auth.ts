import { internalMutation, internalQuery } from '../_generated/server'
import { getLipConfig } from './config'

const TOKEN_REFRESH_BUFFER_MS = 5 * 60 * 1000 // refresh 5 min before expiry

// Called internally by _client to get a valid Bearer token
export async function getValidToken(ctx: {
  runQuery: (fn: any, args?: any) => Promise<any>
  runMutation: (fn: any, args?: any) => Promise<any>
}): Promise<string> {
  const cached = await ctx.runQuery(internal_getToken)
  if (cached) return cached

  const config = getLipConfig()
  const body = new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: config.clientId,
    client_secret: config.clientSecret,
    scope: config.tokenScope,
  })

  const res = await fetch(config.tokenEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`OAuth2 token request failed (${res.status}): ${text}`)
  }

  const data = await res.json() as { access_token: string; expires_in: number }
  const expiresAt = Date.now() + data.expires_in * 1000

  await ctx.runMutation(internal_saveToken, {
    accessToken: data.access_token,
    expiresAt,
  })

  return data.access_token
}

// Internal query: return cached token if still valid
export const internal_getToken = internalQuery({
  handler: async (ctx) => {
    const row = await ctx.db.query('lip_tokens').first()
    if (!row) return null
    if (Date.now() >= row.expiresAt - TOKEN_REFRESH_BUFFER_MS) return null
    return row.accessToken
  },
})

// Internal mutation: upsert token row
export const internal_saveToken = internalMutation({
  handler: async (ctx, args: { accessToken: string; expiresAt: number }) => {
    const existing = await ctx.db.query('lip_tokens').first()
    if (existing) {
      await ctx.db.patch(existing._id, args)
    } else {
      await ctx.db.insert('lip_tokens', args)
    }
  },
})
