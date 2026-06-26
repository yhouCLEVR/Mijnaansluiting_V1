import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'
import type { IntakeVraag } from '../types'

export const getIntakeVragen = action({
  args: { aanvraagId: v.number() },
  handler: async (ctx, args): Promise<IntakeVraag[]> => {
    return lipRequest<IntakeVraag[]>({
      path: `/aanvraag/${args.aanvraagId}/intake`,
      ctx,
    })
  },
})
