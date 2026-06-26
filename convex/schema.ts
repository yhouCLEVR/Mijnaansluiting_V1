import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  // Cached OAuth2 token — single row, refreshed when near expiry
  lip_tokens: defineTable({
    accessToken: v.string(),
    expiresAt: v.number(), // epoch ms
  }),
})
