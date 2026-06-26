const ENVIRONMENTS = {
  dev: 'https://services-dev.mijnaansluiting.nl/services',
  tst: 'https://services-tst.mijnaansluiting.nl/services',
  acc: 'https://services-acc.mijnaansluiting.nl/services',
} as const

type Environment = keyof typeof ENVIRONMENTS

export interface LipConfig {
  clientId: string
  clientSecret: string
  tenantId: string
  netbeheerderCode: string
  baseUrl: string
  tokenEndpoint: string
  tokenScope: string
}

export function getLipConfig(): LipConfig {
  const env = (process.env.LIP_ENVIRONMENT ?? 'acc') as Environment
  if (!(env in ENVIRONMENTS)) {
    throw new Error(`LIP_ENVIRONMENT must be one of: ${Object.keys(ENVIRONMENTS).join(', ')}`)
  }

  const required: Record<string, string | undefined> = {
    LIP_OAUTH2_CLIENT_ID: process.env.LIP_OAUTH2_CLIENT_ID,
    LIP_OAUTH2_CLIENT_SECRET: process.env.LIP_OAUTH2_CLIENT_SECRET,
    LIP_OAUTH2_TENANT_ID: process.env.LIP_OAUTH2_TENANT_ID,
    LIP_NETBEHEERDER_CODE: process.env.LIP_NETBEHEERDER_CODE,
  }

  const missing = Object.entries(required)
    .filter(([, v]) => !v)
    .map(([k]) => k)

  if (missing.length > 0) {
    throw new Error(`Missing required Convex environment variables: ${missing.join(', ')}`)
  }

  const base = ENVIRONMENTS[env]
  const tenantId = process.env.LIP_OAUTH2_TENANT_ID!

  return {
    clientId: process.env.LIP_OAUTH2_CLIENT_ID!,
    clientSecret: process.env.LIP_OAUTH2_CLIENT_SECRET!,
    tenantId,
    netbeheerderCode: process.env.LIP_NETBEHEERDER_CODE!,
    baseUrl: base,
    tokenEndpoint: `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`,
    tokenScope: `${base}/.default`,
  }
}
