import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'

export const submitIntakeAntwoorden = action({
  args: {
    aanvraagId: v.number(),
    antwoorden: v.array(
      v.object({
        vraagCode: v.string(),
        antwoord: v.string(),
        antwoordCode: v.optional(v.union(v.string(), v.null())),
      })
    ),
  },
  handler: async (ctx, args): Promise<void> => {
    await lipRequest<void>({
      method: 'POST',
      path: `/aanvraag/${args.aanvraagId}/intake`,
      body: args.antwoorden,
      ctx,
    })
  },
})
