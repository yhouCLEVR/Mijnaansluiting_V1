import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'
import type { AanvraagListResponse } from '../types'

export const listAanvragen = action({
  args: {
    status: v.optional(v.string()),
    submittedFrom: v.optional(v.string()),
    submittedTo: v.optional(v.string()),
    skip: v.optional(v.number()),
    take: v.optional(v.number()),
  },
  handler: async (ctx, args): Promise<AanvraagListResponse> => {
    return lipRequest<AanvraagListResponse>({
      path: '/aanvraag',
      query: {
        status: args.status,
        submittedFrom: args.submittedFrom,
        submittedTo: args.submittedTo,
        skip: args.skip,
        take: args.take ?? 25,
      },
      ctx,
    })
  },
})
