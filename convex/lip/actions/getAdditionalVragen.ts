import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'
import type { AdditionalVraag } from '../types'

export const getAdditionalVragen = action({
  args: {
    aanvraagId: v.number(),
    objectId: v.number(),
    disciplineId: v.number(),
  },
  handler: async (ctx, args): Promise<AdditionalVraag[]> => {
    return lipRequest<AdditionalVraag[]>({
      path: `/aanvraag/${args.aanvraagId}/aansluitObject/${args.objectId}/discipline/${args.disciplineId}/question`,
      ctx,
    })
  },
})
