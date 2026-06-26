// ─── List response ────────────────────────────────────────────────────────────

export interface AanvraagListItem {
  aanvraagId: number
  submitted: string   // ISO date-time
  status: string
}

export interface AanvraagListResponse {
  count: number
  skip: number
  take: number
  items: AanvraagListItem[]
}

// ─── Full aanvraag detail ─────────────────────────────────────────────────────

export interface Aanvraag {
  aanvraagId: number
  aanmaakDatum: string
  aanvraagDatum: string
  wijzigingsDatum: string
  status: string
  validationStatus: string
  aanleveringswijze: string
  aanvraagVersie: string
  aanvragerReferentie: string | null
  opmerkingKlant: string | null
  wensdatum: string | null
  isCluster: boolean
  isMix: boolean
  isNamensAanvragende: boolean
  disciplines: string
  aantalBijlagen: number
  aansluitObjecten: AansluitObject[]
  contactPersonen: ContactPersoon[]
  coordinerende: Coordinerende | null
  bijlagen: Bijlage[]
}

// ─── AansluitObject ───────────────────────────────────────────────────────────

export interface AansluitObject {
  objectId: number
  objectType: string
  locatieOmschrijving: string | null
  bagObjectCode: string | null
  heeftMeerdereBAGIds: boolean
  wensJaar: number | null
  wensWeek: number | null
  validationStatus: string
  adres: Adres | null
  producten: AanvraagProduct[]
  coordinaten: Coordinaten | null
}

export interface Adres {
  straat: string | null
  huisnummer: string | null
  huisnummerToevoeging: string | null
  postcode: string | null
  plaats: string | null
  land: string | null
}

export interface Coordinaten {
  breedtegraad: number
  lengtegraad: number
  codestelsel: string
}

// ─── Product / Discipline ─────────────────────────────────────────────────────

export interface AanvraagProduct {
  disciplineId: number
  disciplineCode: string         // E | G | H | R | M | W
  dienstCode: string
  subdienstCode: string
  productCode: string
  netbeheerderCode: string
  bedrijfseigenKenmerk: string | null
  eanCode: string | null
  prijsIndicatieEenmalig: number | null
  prijsIndicatieMaandelijks: number | null
  procesStatus: string
  procesVariant: string
  specificatie: string | null
}

// ─── Contact ──────────────────────────────────────────────────────────────────

export interface ContactPersoon {
  naam: string
  emailadres: string | null
  telefoonnummer: string | null
  contactKenmerk: string | null
  notificatieVoorkeur: string | null
}

export interface Coordinerende {
  organisatieCode: string
  verzorgingsgebiedContractCode: string | null
  heeftMeerdereCoordinerenden: boolean
}

export interface Bijlage {
  bijlageId: number
  bestandsnaam: string
  mimeType: string
  omschrijving: string | null
  documentSoort: string | null
  vraagCode: string | null
  netbeheerderCode: string | null
  bestandsgrootte: number
}

// ─── Intake ───────────────────────────────────────────────────────────────────

export interface IntakeVraag {
  vraagCode: string
  vraag: string
  vraagType: string
  antwoord: string | null
  antwoordCode: string | null
  netbeheerderCode: string
}

export interface IntakeAntwoord {
  vraagCode: string
  antwoord: string
  antwoordCode: string | null
}

// ─── Status ───────────────────────────────────────────────────────────────────

export type TrackAndTraceStatusCode =
  | '3a' | '3b' | '3c'
  | '4' | '4.1'
  | '5'
  | '8' | '8.1' | '8.2'
  | '9.1' | '9.2' | '9.3' | '9.4' | '9.5' | '9.6'

export interface HuidigeStatus {
  aanvraagId: number
  objectId: number
  disciplineId: number
  status: TrackAndTraceStatusCode
  planDatum: string | null
  lastModified: string
}

export interface StatusHistoryItem {
  status: TrackAndTraceStatusCode
  planDatum: string | null
  additioneleMelding: string | null
  changedAt: string
  changedBy: string | null
}

export interface StatusenListResponse {
  count: number
  offset: number
  limit: number
  items: StatusenItem[]
}

export interface StatusenItem {
  aanvraagId: number
  objectId: number
  disciplineId: number
  status: TrackAndTraceStatusCode
  lastModified: string
}

// ─── Update requests ──────────────────────────────────────────────────────────

export interface Behandelaar {
  naam: string
  adres: string | null
  telefoon: string | null
}

export interface StatusUpdate {
  disciplineId: number
  objectId: number
  status: TrackAndTraceStatusCode
  planDatum?: string | null
  additioneleMelding?: string | null
  behandelaar?: Behandelaar | null
  isBetaald?: boolean | null
  isCorrectie?: boolean | null
  notificatieOnderdrukken?: boolean | null
  wachtlijstPlanning?: string | null
}

export interface BulkStatusUpdate {
  aansluitingsObjecten?: Array<{ objectId?: number | null; disciplineIds?: number[] | null }> | null
  status: TrackAndTraceStatusCode
  planDatum?: string | null
  additioneleMelding?: string | null
  behandelaar?: Behandelaar | null
  isBetaald?: boolean | null
  isCorrectie?: boolean | null
  notificatieOnderdrukken?: boolean | null
  wachtlijstPlanning?: string | null
}

// ─── Related aanvragen ────────────────────────────────────────────────────────

export interface RelatedAanvraag {
  aanvraagId: number
  relationType: string
}

// ─── Additional question ──────────────────────────────────────────────────────

export interface AdditionalVraag {
  vraagCode: string
  vraag: string
  vraagType: string
  antwoord: string | null
  antwoordCode: string | null
}
