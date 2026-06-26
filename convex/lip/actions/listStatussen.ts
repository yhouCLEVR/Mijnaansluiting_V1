import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'
import type { StatusenListResponse } from '../types'

export const listStatussen = action({
  args: {
    status: v.optional(v.string()),
    lastModifiedFrom: v.optional(v.string()),
    lastModifiedTo: v.optional(v.string()),
    offset: v.optional(v.number()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args): Promise<StatusenListResponse> => {
    return lipRequest<StatusenListResponse>({
      path: '/statussen',
      query: {
        status: args.status,
        lastModifiedFrom: args.lastModifiedFrom,
        lastModifiedTo: args.lastModifiedTo,
        _offset: args.offset,
        _limit: args.limit ?? 25,
      },
      ctx,
    })
  },
})
