/**
 * Article registry powering /blog and /blog/:slug.
 *
 * One file per article in `src/data/articles/`, listed in the `articles` array below.
 * Writing rules and the topic queue: `seo/daily-post-playbook.md`.
 */

import type { ReactNode } from 'react'

export interface ArticleFAQ {
  q: string
  a: string
}

export interface RelatedLink {
  label: string
  /** Root-relative URL, e.g. "/category/arrow-boards" or "/product/wanco-arrow-board" */
  path: string
}

/**
 * Metadata-only slice of an article — everything the blog listing needs.
 * Does NOT include `body`, so the listing page does not pull in heavy ReactNode
 * trees for articles the visitor has not clicked into yet.
 */
export interface ArticleMeta {
  slug: string
  title: string
  excerpt: string
  metaDescription?: string
  primaryKeyword: string
  secondaryKeywords?: string[]
  targetVolume: number
  datePublished: string
  dateModified?: string
  author?: string
  readMinutes: number
  /** Unique 1200x675 photo in /photos/blog/. A `-640.webp` copy must sit next to it. */
  heroImage: string
  heroAlt: string
  faqs?: ArticleFAQ[]
  relatedProducts?: RelatedLink[]
  relatedArticles?: string[]
}

/** Full article — ArticleMeta plus the rendered body. Used by /blog/:slug. */
export interface Article extends ArticleMeta {
  /** The article body. Use article-body Tailwind utilities. */
  body: ReactNode
}

// Imports are kept static so Vite tree-shakes and includes the bodies in the bundle.
import { articleAccessiblePedestrianDetourSidewalkWork } from './articles/accessible-pedestrian-detour-sidewalk-work'
import { articleBarricadeFeetFlatOrBridge } from './articles/barricade-feet-flat-or-bridge'
import { articleSteelBarricadeStorage } from './articles/steel-barricade-storage'
import { articleTownBarricadeInventory } from './articles/town-barricade-inventory'
import { articleTerminalConstructionAreaBarricades } from './articles/terminal-construction-area-barricades'
import { articleGraduationGameDayCrowdPlan } from './articles/graduation-game-day-crowd-plan'
import { articleEventQueueLineBarricadeLayout } from './articles/event-queue-line-barricade-layout'
import { articleStreetClosureForEventBarricades } from './articles/street-closure-for-event-barricades'
import { articleUniformTrafficControlDevicesMutcdGuide } from './articles/uniform-traffic-control-devices-mutcd-guide'
import { articleAutomatedFlaggerAssistanceDeviceAfadGuide } from './articles/automated-flagger-assistance-device-afad-guide'
import { articlePortableTrafficControlDevicesGuide } from './articles/portable-traffic-control-devices-guide'
import { articleTrafficControlDevicesGuide } from './articles/traffic-control-devices-guide'
import { articleHowManyConesForLaneClosure } from './articles/how-many-cones-for-lane-closure'
import { articleTypeIiiBarricadeVsTypeITypeIi } from './articles/type-iii-barricade-vs-type-i-type-ii'
import { articleMutcdTaperLengthFormulaNj } from './articles/mutcd-taper-length-formula'
import { articleTemporaryTrafficControlPlanUtilityJob } from './articles/temporary-traffic-control-plan-utility-job'
import { articleRoadConesVsTrafficCones } from './articles/road-cones-vs-traffic-cones'
import { articleConeZoneWorkZoneGuide } from './articles/cone-zone-work-zone-guide'
import { articleBarricadesTypesUsesGuide } from './articles/barricades-types-uses-guide'
import { articleJerseyBarricadesGuide } from './articles/jersey-barricades-guide'
import { articleRoadSignalsAndSignsGuide } from './articles/road-signals-and-signs-guide'
import { articlePedestrianCrosswalkSignsMutcd } from './articles/pedestrian-crosswalk-signs-mutcd'
import { articleParkingConesBuyingGuide } from './articles/parking-cones-buying-guide'
import { articleTrafficSafetyConesPillarGuide } from './articles/traffic-safety-cones-pillar-guide'
import { articlePedestrianCrossingSignsMutcdGuide } from './articles/pedestrian-crossing-signs-mutcd-guide'
import { articleWhatIsATrafficPylon } from './articles/what-is-a-traffic-pylon'
import { articleHazardConesVsTrafficCones } from './articles/hazard-cones-vs-traffic-cones'
import { articleMassDotQualifiedTrafficControlEquipment } from './articles/dot-qualified-traffic-control-equipment'
import { articleOfficialTrafficControlDeviceMutcd } from './articles/official-traffic-control-device-mutcd'
import { articleTrafficControllerSignMutcd } from './articles/traffic-controller-sign-mutcd'
import { articleTrafficConesBuyingGuide } from './articles/traffic-cones-buying-guide'
import { articleOrangeConesExplained } from './articles/orange-cones-explained'
import { articleStreetConesGuide } from './articles/street-cones-guide'
import { articleSafetyPylonsVsTrafficCones } from './articles/safety-pylons-vs-traffic-cones'
import { articlePedestrianCrossingSignalMutcdGuide } from './articles/pedestrian-crossing-signal-mutcd-guide'
import { articleCrowdControlBarriersBuyingGuide } from './articles/crowd-control-barriers-buying-guide'
import { articleTrafficBarriersTypesComparison } from './articles/traffic-barriers-types-comparison'
import { articleTrafficBarrelsBuyingGuide } from './articles/traffic-barrels-buying-guide'
import { articleRubberSpeedBumpsBuyingGuide } from './articles/rubber-speed-bumps-buying-guide'
import { articleCollapsibleTrafficConesGuide } from './articles/collapsible-traffic-cones-guide'
import { articleTrafficConesForSaleBuyingGuide } from './articles/traffic-cones-for-sale-buying-guide'
import { articleConstructionConesExplained } from './articles/construction-cones-explained'
import { articleRoadBarriersTypesComparison } from './articles/road-barriers-types-comparison'
import { articleTrafficDelineatorsGuide } from './articles/traffic-delineators-guide'
import { articleTrafficControlSignsMutcdGuide } from './articles/traffic-control-signs-mutcd-guide'
import { articleSafetyConesBuyingGuide } from './articles/safety-cones-buying-guide'
import { articleTrafficBarricadesPillarGuide } from './articles/traffic-barricades-pillar-guide'
import { articleRubberSpeedHumpsVsSpeedBumps } from './articles/rubber-speed-humps-vs-speed-bumps'
import { articleYellowCautionTapeBuyingGuide } from './articles/yellow-caution-tape-buying-guide'
import { articleWaterFilledBarriersBuyingGuide } from './articles/water-filled-barriers-buying-guide'
import { articleBikeRackBarricadesEventsGuide } from './articles/bike-rack-barricades-events-guide'

import { articlePedestrianSignsPillarGuide } from './articles/pedestrian-signs-pillar-guide'

import { articleConstructionCautionTapeBuyingGuide } from './articles/construction-caution-tape-buying-guide'

import { articleTrafficSafetyStoresBuyingGuide } from './articles/traffic-safety-stores-buying-guide'

import { articleWhatAreBarricadeCovers } from './articles/what-are-barricade-covers'

import { articleNoParkingConesGuide } from './articles/no-parking-cones-guide'

import { articleRedConesExplained } from './articles/red-cones-explained'
import { articleTrafficSignsForSaleBuyingGuide } from './articles/traffic-signs-for-sale-buying-guide'
import { articleLargeTrafficConesBuyingGuide } from './articles/large-traffic-cones-buying-guide'
import { articleHighwayConesGuide } from './articles/highway-cones-guide'
import { articleTrafficSafetySupplyBuyingGuide } from './articles/traffic-safety-supply-buying-guide'
import { articleSmallTrafficConesBuyingGuide } from './articles/small-traffic-cones-buying-guide'
import { articleTrafficSafetySignsBuyingGuide } from './articles/traffic-safety-signs-buying-guide'
import { articlePedestrianBarriersGuide } from './articles/pedestrian-barriers-guide'
import { articlePlasticJerseyBarriersVsConcrete } from './articles/plastic-jersey-barriers-vs-concrete'
import { articleAFrameBarricadesGuide } from './articles/a-frame-barricades-guide'
import { articleDangerTapeVsCautionTapeGuide } from './articles/danger-tape-vs-caution-tape-guide'
import { articleMetalBarricadesBuyingGuide } from './articles/metal-barricades-buying-guide'
import { articleParkingLotBarricadesGuide } from './articles/parking-lot-barricades-guide'
import { articleTrafficConeSignsGuide } from './articles/traffic-cone-signs-guide'
import { articleConcreteBarriersForSaleGuide } from './articles/concrete-barriers-for-sale-guide'
import { articlePlasticBarricadesPillarGuide } from './articles/plastic-barricades-pillar-guide'
import { articleRoadBarricadesExplained } from './articles/road-barricades-explained'
import { articleWhiteTrafficConesGuide } from './articles/white-traffic-cones-guide'
import { articleBlueTrafficConesGuide } from './articles/blue-traffic-cones-guide'
import { articleSafeBarriersPillarGuide } from './articles/safe-barriers-pillar-guide'
import { articlePedestrianWalkSignalGuide } from './articles/pedestrian-walk-signal-guide'
import { articleGreenTrafficConesGuide } from './articles/green-traffic-cones-guide'
import { articleJerseyBarriersForSaleNearMe } from './articles/jersey-barriers-for-sale-near-me'
import { articleCustomTrafficConesBuyingGuide } from './articles/custom-traffic-cones-buying-guide'
import { articleBlackTrafficConesGuide } from './articles/black-traffic-cones-guide'
import { articleChannelizerConesGuide } from './articles/channelizer-cones-guide'
import { articleLowProfileBarricadesGuide } from './articles/low-profile-barricades-guide'
import { articlePinkTrafficConesGuide } from './articles/pink-traffic-cones-guide'
import { article18InchTrafficConesGuide } from './articles/18-inch-traffic-cones-guide'
import { articleConstructionBarricadeGuide } from './articles/construction-barricade-guide'
import { articlePlasticTrafficBarriersGuide } from './articles/plastic-traffic-barriers-guide'
import { articleExpandableBarricadeGuide } from './articles/expandable-barricade-guide'
import { articleSteelBarricadesGuide } from './articles/steel-barricades-guide'
import { articleLowProfileAirportBarricadesGuide } from './articles/low-profile-airport-barricades-guide'
import { articleDelineatorConesGuide } from './articles/delineator-cones-guide'
import { articleReflectiveTrafficConesGuide } from './articles/reflective-traffic-cones-guide'
import { articleYellowTrafficConesGuide } from './articles/yellow-traffic-cones-guide'
import { articleEventBarricadesBuyingGuide } from './articles/event-barricades-buying-guide'
import { articleCheapTrafficConesGuide } from './articles/cheap-traffic-cones-guide'
import { articleOrangeTrafficConesGuide } from './articles/orange-traffic-cones-guide'
import { articleSafetyConesForSaleGuide } from './articles/safety-cones-for-sale-guide'
import { article28InchTrafficConesGuide } from './articles/28-inch-traffic-cones-guide'
import { articleFoldableTrafficConesGuide } from './articles/foldable-traffic-cones-guide'
import { articleRoadTrafficBarrierGuide } from './articles/road-traffic-barrier-guide'
import { article36InchTrafficConesGuide } from './articles/36-inch-traffic-cones-guide'
import { articleRedDangerTapeGuide } from './articles/red-danger-tape-guide'
import { articleRoadClosedBarricadeGuide } from './articles/road-closed-barricade-guide'
import { articleRetractableBarricadeGuide } from './articles/retractable-barricade-guide'
import { articleTrafficConeLightsGuide } from './articles/traffic-cone-lights-guide'
import { articleWeightedTrafficConesGuide } from './articles/weighted-traffic-cones-guide'
import { articleWaterFilledJerseyBarriersGuide } from './articles/water-filled-jersey-barriers-guide'
import { articleType1BarricadeGuide } from './articles/type-1-barricade-guide'
import { articleRoadDelineatorsGuide } from './articles/road-delineators-guide'
import { articleParadeBarricadesGuide } from './articles/parade-barricades-guide'
import { articleBarricadesForSaleBuyingGuide } from './articles/barricades-for-sale-buying-guide'
import { articleType2BarricadeGuide } from './articles/type-2-barricade-guide'
import { articleRubberTrafficConesGuide } from './articles/rubber-traffic-cones-guide'
import { articleUsedJerseyBarriersForSaleGuide } from './articles/used-jersey-barriers-for-sale-guide'
import { articleTemporaryBarricadeGuide } from './articles/temporary-barricade-guide'
import { articleOrangeConesOnTheRoadMeaning } from './articles/orange-cones-on-the-road-meaning'
import { articleRoadConesForSaleBuyingGuide } from './articles/road-cones-for-sale-buying-guide'
import { articleOrangeConstructionConesGuide } from './articles/orange-construction-cones-guide'
import { articleConstructionConesForSalePillarGuide } from './articles/construction-cones-for-sale-pillar-guide'
import { articleBarricadeForTrafficFaqGuide } from './articles/barricade-for-traffic-faq-guide'
import { articleRoadConstructionConesDecisionGuide } from './articles/road-construction-cones-decision-guide'

export const articles: Article[] = [
  articleAccessiblePedestrianDetourSidewalkWork,
  articleBarricadeFeetFlatOrBridge,
  articleSteelBarricadeStorage,
  articleTownBarricadeInventory,
  articleTerminalConstructionAreaBarricades,
  articleGraduationGameDayCrowdPlan,
  articleEventQueueLineBarricadeLayout,
  articleStreetClosureForEventBarricades,
  articleRoadConstructionConesDecisionGuide,
  articleBarricadeForTrafficFaqGuide,
  articleConstructionConesForSalePillarGuide,
  articleOrangeConstructionConesGuide,
  articleRoadConesForSaleBuyingGuide,
  articleOrangeConesOnTheRoadMeaning,
  articleTemporaryBarricadeGuide,
  articleUsedJerseyBarriersForSaleGuide,
  articleRubberTrafficConesGuide,
  articleType2BarricadeGuide,
  articleBarricadesForSaleBuyingGuide,
  articleParadeBarricadesGuide,
  articleRoadDelineatorsGuide,
  articleType1BarricadeGuide,
  articleWaterFilledJerseyBarriersGuide,
  articleWeightedTrafficConesGuide,
  articleTrafficConeLightsGuide,
  articleRetractableBarricadeGuide,
  articleRoadClosedBarricadeGuide,
  articleRedDangerTapeGuide,
  article36InchTrafficConesGuide,
  articleRoadTrafficBarrierGuide,
  articleFoldableTrafficConesGuide,
  article28InchTrafficConesGuide,
  articleSafetyConesForSaleGuide,
  articleOrangeTrafficConesGuide,
  articleCheapTrafficConesGuide,
  articleEventBarricadesBuyingGuide,
  articleYellowTrafficConesGuide,
  articleReflectiveTrafficConesGuide,
  articleDelineatorConesGuide,
  articleLowProfileAirportBarricadesGuide,
  articleSteelBarricadesGuide,
  articleExpandableBarricadeGuide,
  articlePlasticTrafficBarriersGuide,
  articleConstructionBarricadeGuide,
  article18InchTrafficConesGuide,
  articlePinkTrafficConesGuide,
  articleLowProfileBarricadesGuide,
  articleChannelizerConesGuide,
  articleBlackTrafficConesGuide,
  articleCustomTrafficConesBuyingGuide,
  articleJerseyBarriersForSaleNearMe,
  articleGreenTrafficConesGuide,
  articlePedestrianWalkSignalGuide,
  articleSafeBarriersPillarGuide,
  articleBlueTrafficConesGuide,
  articleWhiteTrafficConesGuide,
  articleRoadBarricadesExplained,
  articlePlasticBarricadesPillarGuide,
  articleConcreteBarriersForSaleGuide,
  articleTrafficConeSignsGuide,
  articleParkingLotBarricadesGuide,
  articleMetalBarricadesBuyingGuide,
  articleDangerTapeVsCautionTapeGuide,
  articleAFrameBarricadesGuide,
  articlePlasticJerseyBarriersVsConcrete,
  articlePedestrianBarriersGuide,
  articleTrafficSafetySignsBuyingGuide,
  articleSmallTrafficConesBuyingGuide,
  articleTrafficSafetySupplyBuyingGuide,
  articleRedConesExplained,
  articleTrafficSignsForSaleBuyingGuide,
  articleLargeTrafficConesBuyingGuide,
  articleHighwayConesGuide,
  articleNoParkingConesGuide,
  articleWhatAreBarricadeCovers,
  articleTrafficSafetyStoresBuyingGuide,
  articleConstructionCautionTapeBuyingGuide,
  articlePedestrianSignsPillarGuide,
  articleSafetyConesBuyingGuide,
  articleTrafficBarricadesPillarGuide,
  articleRubberSpeedHumpsVsSpeedBumps,
  articleYellowCautionTapeBuyingGuide,
  articleWaterFilledBarriersBuyingGuide,
  articleBikeRackBarricadesEventsGuide,
  articleTrafficConesForSaleBuyingGuide,
  articleConstructionConesExplained,
  articleRoadBarriersTypesComparison,
  articleTrafficDelineatorsGuide,
  articleTrafficControlSignsMutcdGuide,
  articleCrowdControlBarriersBuyingGuide,
  articleTrafficBarriersTypesComparison,
  articleTrafficBarrelsBuyingGuide,
  articleRubberSpeedBumpsBuyingGuide,
  articleCollapsibleTrafficConesGuide,
  articleTrafficConesBuyingGuide,
  articleOrangeConesExplained,
  articleStreetConesGuide,
  articleSafetyPylonsVsTrafficCones,
  articlePedestrianCrossingSignalMutcdGuide,
  articleParkingConesBuyingGuide,
  articleTrafficSafetyConesPillarGuide,
  articlePedestrianCrossingSignsMutcdGuide,
  articleWhatIsATrafficPylon,
  articleHazardConesVsTrafficCones,
  articleMassDotQualifiedTrafficControlEquipment,
  articleOfficialTrafficControlDeviceMutcd,
  articleTrafficControllerSignMutcd,
  articleConeZoneWorkZoneGuide,
  articleBarricadesTypesUsesGuide,
  articleJerseyBarricadesGuide,
  articleRoadSignalsAndSignsGuide,
  articlePedestrianCrosswalkSignsMutcd,
  articleRoadConesVsTrafficCones,
  articleTypeIiiBarricadeVsTypeITypeIi,
  articleMutcdTaperLengthFormulaNj,
  articleTemporaryTrafficControlPlanUtilityJob,
  articleHowManyConesForLaneClosure,
  articleTrafficControlDevicesGuide,
  articleUniformTrafficControlDevicesMutcdGuide,
  articleAutomatedFlaggerAssistanceDeviceAfadGuide,
  articlePortableTrafficControlDevicesGuide,
]

/** Returns articles sorted newest-first. */
export function getAllArticles(): Article[] {
  return [...articles].sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1))
}

/**
 * Returns article metadata sorted newest-first, with `body` stripped.
 * Use this on the /blog listing page so ReactNode bodies are not evaluated
 * for articles the visitor has not navigated to.
 */
export function getAllArticlesMeta(): ArticleMeta[] {
  return getAllArticles().map(({ body: _body, ...meta }) => meta)
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}

/** Words that appear across most articles and say nothing about the topic. */
const GENERIC_WORDS = new Set(
  'a an and are at buying by explained for from guide how in is it mutcd near nj of on or pillar sale the to traffic types uses vs what when which with'.split(' '),
)

function topicWords(a: Article): Set<string> {
  const text = [a.slug.replace(/-/g, ' '), a.primaryKeyword].join(' ').toLowerCase()
  return new Set(
    (text.match(/[a-z0-9]+/g) || []).map((w) => (w.length > 3 ? w.replace(/s$/, '') : w)).filter((w) => !GENERIC_WORDS.has(w)),
  )
}

/** Topic words the two articles share, as a fraction of all their topic words. */
function topicOverlap(a: Set<string>, b: Set<string>): number {
  const shared = [...a].filter((w) => b.has(w)).length
  return shared / (a.size + b.size - shared || 1)
}

/**
 * Hand-picked related articles first, then the closest by topic. The last slot
 * goes to the next article alphabetically, a ring through every article, so
 * each one is always linked from at least one other.
 */
export function getRelatedArticles(slug: string, limit = 4): Article[] {
  const current = getArticleBySlug(slug)
  if (!current) return []
  const ring = [...articles].sort((a, b) => (a.slug < b.slug ? -1 : 1))
  const next = ring[(ring.findIndex((a) => a.slug === slug) + 1) % ring.length]

  const words = topicWords(current)
  const explicit = (current.relatedArticles || [])
    .map((s) => getArticleBySlug(s))
    .filter((a): a is Article => !!a)
  const similar = articles
    .map((a) => ({ a, score: topicOverlap(words, topicWords(a)) }))
    .sort((x, y) => y.score - x.score)
    .map(({ a }) => a)

  const picks = [...new Set([...explicit, ...similar])].filter((a) => a !== current && a !== next)
  return [...picks.slice(0, limit - 1), next]
}
