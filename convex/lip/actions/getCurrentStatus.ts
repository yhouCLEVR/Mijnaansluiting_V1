import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'
import type { HuidigeStatus } from '../types'

export const getCurrentStatus = action({
  args: {
    aanvraagId: v.number(),
    objectId: v.number(),
    disciplineId: v.number(),
  },
  handler: async (ctx, args): Promise<HuidigeStatus> => {
    return lipRequest<HuidigeStatus>({
      path: `/aanvraag/${args.aanvraagId}/object/${args.objectId}/discipline/${args.disciplineId}/huidige-status`,
      ctx,
    })
  },
})
