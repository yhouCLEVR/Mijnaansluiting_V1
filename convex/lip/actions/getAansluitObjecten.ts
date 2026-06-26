import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'
import type { AansluitObject } from '../types'

export const getAansluitObjecten = action({
  args: { aanvraagId: v.number() },
  handler: async (ctx, args): Promise<AansluitObject[]> => {
    return lipRequest<AansluitObject[]>({
      path: `/aanvraag/${args.aanvraagId}/aansluitObject`,
      ctx,
    })
  },
})
