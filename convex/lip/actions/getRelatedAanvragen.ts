import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'
import type { RelatedAanvraag } from '../types'

export const getRelatedAanvragen = action({
  args: { aanvraagId: v.number() },
  handler: async (ctx, args): Promise<RelatedAanvraag[]> => {
    return lipRequest<RelatedAanvraag[]>({
      path: `/aanvraag/${args.aanvraagId}/aanvraag-gerelateerd`,
      ctx,
    })
  },
})
