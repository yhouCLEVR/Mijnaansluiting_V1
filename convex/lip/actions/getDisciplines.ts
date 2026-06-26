import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'
import type { AanvraagProduct } from '../types'

export const getDisciplines = action({
  args: {
    aanvraagId: v.number(),
    objectId: v.number(),
  },
  handler: async (ctx, args): Promise<AanvraagProduct[]> => {
    return lipRequest<AanvraagProduct[]>({
      path: `/aanvraag/${args.aanvraagId}/aansluitObject/${args.objectId}/discipline`,
      ctx,
    })
  },
})
