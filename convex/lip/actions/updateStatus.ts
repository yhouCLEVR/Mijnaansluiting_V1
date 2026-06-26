import { action } from '../../_generated/server'
import { v } from 'convex/values'
import { lipRequest } from '../_client'

const behandelaarValidator = v.optional(
  v.union(
    v.null(),
    v.object({
      naam: v.string(),
      adres: v.optional(v.union(v.string(), v.null())),
      telefoon: v.optional(v.union(v.string(), v.null())),
    })
  )
)

const statusUpdateValidator = v.object({
  disciplineId: v.number(),
  objectId: v.number(),
  status: v.string(),
  planDatum: v.optional(v.union(v.string(), v.null())),
  additioneleMelding: v.optional(v.union(v.string(), v.null())),
  behandelaar: behandelaarValidator,
  isBetaald: v.optional(v.union(v.boolean(), v.null())),
  isCorrectie: v.optional(v.union(v.boolean(), v.null())),
  notificatieOnderdrukken: v.optional(v.union(v.boolean(), v.null())),
  wachtlijstPlanning: v.optional(v.union(v.string(), v.null())),
})

export const updateStatus = action({
  args: {
    aanvraagId: v.number(),
    updates: v.array(statusUpdateValidator),
  },
  handler: async (ctx, args): Promise<void> => {
    await lipRequest<void>({
      method: 'PATCH',
      path: `/aanvraag/${args.aanvraagId}`,
      body: args.updates,
      ctx,
    })
  },
})
