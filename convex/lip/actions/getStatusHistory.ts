import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'
import type { StatusHistoryItem } from '../types'

export const getStatusHistory = action({
  args: {
    aanvraagId: v.number(),
    objectId: v.number(),
    disciplineId: v.number(),
  },
  handler: async (ctx, args): Promise<StatusHistoryItem[]> => {
    return lipRequest<StatusHistoryItem[]>({
      path: `/aanvraag/${args.aanvraagId}/object/${args.objectId}/discipline/${args.disciplineId}/status`,
      ctx,
    })
  },
})
