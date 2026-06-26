import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'
import type { Aanvraag } from '../types'

export const getAanvraag = action({
  args: { aanvraagId: v.number() },
  handler: async (ctx, args): Promise<Aanvraag> => {
    return lipRequest<Aanvraag>({
      path: `/aanvraag/${args.aanvraagId}`,
      ctx,
    })
  },
})
