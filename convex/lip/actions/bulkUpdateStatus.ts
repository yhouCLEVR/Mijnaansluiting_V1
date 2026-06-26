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

const bulkUpdateValidator = v.object({
  aansluitingsObjecten: v.optional(
    v.union(
      v.null(),
      v.array(
        v.object({
          objectId: v.optional(v.union(v.number(), v.null())),
          disciplineIds: v.optional(v.union(v.array(v.number()), v.null())),
        })
      )
    )
  ),
  status: v.string(),
  planDatum: v.optional(v.union(v.string(), v.null())),
  additioneleMelding: v.optional(v.union(v.string(), v.null())),
  behandelaar: behandelaarValidator,
  isBetaald: v.optional(v.union(v.boolean(), v.null())),
  isCorrectie: v.optional(v.union(v.boolean(), v.null())),
  notificatieOnderdrukken: v.optional(v.union(v.boolean(), v.null())),
  wachtlijstPlanning: v.optional(v.union(v.string(), v.null())),
})

export const bulkUpdateStatus = action({
  args: {
    aanvraagId: v.number(),
    updates: v.array(bulkUpdateValidator),
  },
  handler: async (ctx, args): Promise<void> => {
    await lipRequest<void>({
      method: 'PATCH',
      path: `/aanvraag/${args.aanvraagId}/bulk`,
      body: args.updates,
      ctx,
    })
  },
})
