import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "hazard cones" (50K/mo, High comp).
 * Commercial-intent comparison — distinguishes "hazard cone" (the broader
 * category, often facility-safety / wet-floor / spill-marking gear) from a
 * "traffic cone." Pivots toward the right TrafficKit SKUs.
 */
export const articleHazardConesVsTrafficCones: Article = {
  slug: 'hazard-cones-vs-traffic-cones',
  title: 'Hazard Cones vs. Traffic Cones: When You Need a Wet-Floor Cone, a Caution Cone, or a Real Road Cone',
  excerpt:
    '"Hazard cone" is a fuzzy term — it could mean a 12-inch wet-floor sign, a yellow caution cone, or a full 28-inch road cone with reflective collars. Here is which one each situation actually needs.',
  metaDescription:
    'Hazard cones explained: wet-floor cones, yellow caution cones, OSHA spill cones, and full road-grade traffic cones. Which one fits each situation.',
  primaryKeyword: 'hazard cones',
  secondaryKeywords: [
    'safety cones',
    'caution cones',
    'wet floor cones',
    'yellow safety cones',
    'osha hazard cones',
    'spill cones',
    'orange cones',
  ],
  targetVolume: 50000,
  datePublished: '2026-04-28',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/hazard-cones-vs-traffic-cones.webp',
  heroAlt: 'Orange cone beside a column painted with yellow and black hazard stripes',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      '"Hazard cone" is a catch-all term. In facility-safety and janitorial contexts, it means a ',
      h('strong', null, 'yellow wet-floor or caution cone'),
      ' (12–24 in, fold-out or A-frame, no reflective collar). In construction or roadway use, it means a ',
      h('strong', null, 'fluorescent-orange traffic cone'),
      ' (18–36 in, weighted rubber base). They are not interchangeable: a yellow wet-floor cone has zero standing on a road work zone, and a road traffic cone is overkill for a spill in aisle 5. This guide separates the two and shows which to buy for each situation.',
    ),

    h('h2', null, 'The two categories — quick reference'),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h(
          'thead',
          null,
          h(
            'tr',
            null,
            h('th', { className: 'text-left p-2 border-b' }, ''),
            h('th', { className: 'text-left p-2 border-b' }, 'Wet-floor / caution cone'),
            h('th', { className: 'text-left p-2 border-b' }, 'Traffic / road cone'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', { className: 'p-2 font-semibold' }, 'Color'),
            h('td', { className: 'p-2' }, 'Yellow (occasionally lime / red)'),
            h('td', { className: 'p-2' }, 'Fluorescent orange'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2 font-semibold' }, 'Height'),
            h('td', { className: 'p-2' }, '12–24 in'),
            h('td', { className: 'p-2' }, '18, 28, 36 in'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2 font-semibold' }, 'Body'),
            h('td', { className: 'p-2' }, 'Fold-out plastic or A-frame'),
            h('td', { className: 'p-2' }, 'Solid hollow PVC + rubber base'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2 font-semibold' }, 'Cone weight'),
            h('td', { className: 'p-2' }, '< 1 lb (decorative)'),
            h('td', { className: 'p-2' }, '4–12 lb (functional)'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2 font-semibold' }, 'Reflective?'),
            h('td', { className: 'p-2' }, 'Rare'),
            h('td', { className: 'p-2' }, 'Required for night use, or lighted'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2 font-semibold' }, 'Spec'),
            h('td', { className: 'p-2' }, 'OSHA 1910.144 color code'),
            h('td', { className: 'p-2' }, 'MUTCD Section 6K.03'),
          ),
        ),
      ),
    ),

    h('h2', null, 'When you need a wet-floor or caution cone'),
    h(
      'p',
      null,
      'Yellow caution cones (sometimes called "hazard cones" or "wet-floor cones") are facility-safety gear. They follow the common safety color practice of yellow for "caution" hazards — slip / trip / fall risks, low-clearance, projecting object. Common buyers:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Janitorial services for slip-hazard marking after mopping or after a spill.'),
      h('li', null, 'Property managers for elevator-out / stairwell-closed routing.'),
      h('li', null, 'Restaurant and hospitality ops for ingress-side wet-floor warnings.'),
      h('li', null, 'Airports and transit for slip and trip hazard marking on tile / smooth flooring.'),
      h('li', null, 'Healthcare facilities for floor-cleaning and infection-control zone marking.'),
    ),
    h(
      'p',
      null,
      'Spec-wise, yellow caution cones do not have stability requirements — they sit on a flat floor and never face wind or vehicle slipstream. Most are 24–26 in tall, fold flat for storage, weigh under a pound, and read "CAUTION — WET FLOOR" or "CAUTION — CUIDADO" in two languages. The cheap ones tip if a stroller bumps them; the better ones have a wider A-frame base.',
    ),

    h('h2', null, 'When you need a real traffic / road cone'),
    h(
      'p',
      null,
      'Once you are routing vehicles or pedestrians on or near a roadway, a yellow caution cone is the wrong tool. The MUTCD requires cones in work zones to be predominantly orange, so a yellow cone does not meet it. Use a traffic cone (also called a "road cone," "safety cone," "construction cone," or "parking cone") for:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Lane closures, taper setup, buffer-and-activity-area marking on any public road.'),
      h('li', null, 'Parking-lot routing where a public-road driveway connects to the lot.'),
      h('li', null, 'Construction-zone perimeters where vehicles or heavy equipment operate.'),
      h('li', null, 'Outdoor event ingress where vehicles cross or staff a route.'),
      h('li', null, 'Any nighttime hazard on a public road. Cones there must be at least 28 in tall and retroreflective or lighted, and caution cones are not.'),
    ),

    h('h2', null, 'The OSHA color code (and why it is not the same as MUTCD)'),
    h(
      'p',
      null,
      'Workplaces commonly use these safety colors. Check OSHA 1910.144 and your site standard for the rules that apply:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Red:'), ' fire / emergency / immediate-stop equipment.'),
      h('li', null, h('strong', null, 'Yellow:'), ' caution — slip, trip, fall, projecting / low-clearance hazards.'),
      h('li', null, h('strong', null, 'Orange:'), ' warning on machines or equipment, and the main color for cones in road work zones.'),
      h('li', null, h('strong', null, 'Green:'), ' safety / first-aid / emergency-egress equipment.'),
      h('li', null, h('strong', null, 'Blue:'), ' information / out-of-service.'),
    ),
    h(
      'p',
      null,
      'OSHA governs workplace conditions; MUTCD governs traffic control on public roads. They are separate systems, so a color that works on a shop floor may not be right on a road. Buy yellow for a wet-floor; buy orange for a road.',
    ),

    h('h2', null, 'Where each cone fails'),
    h('h3', null, 'Yellow caution cone failures'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Used on a roadway.'), ' First and most common — yellow cones do not meet the MUTCD work-zone color rule.'),
      h('li', null, h('strong', null, 'Tipped by an HVAC slipstream or door swing.'), ' The lightest cones (under 1 lb) blow over near building entries and air-handler discharges.'),
      h('li', null, h('strong', null, 'Hidden under a display.'), ' If the cone is visible only from one angle, traffic from the other direction has no warning. Use two cones, not one.'),
      h('li', null, h('strong', null, 'Faded yellow.'), ' UV is not the issue indoors, but cleaning-chemical exposure (bleach, ammonia) yellows the plastic toward dingy beige.'),
    ),
    h('h3', null, 'Orange traffic cone failures'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Wrong size for speed.'), ' 18-inch cones on a high-speed road or at night are below the MUTCD minimum of 28 inches.'),
      h('li', null, h('strong', null, 'No reflective collar at night.'), ' At night, 28 to 36 in cones need a 6 in white band near the top and a 4 in white band below it, or lights.'),
      h('li', null, h('strong', null, 'Cracked PVC base.'), ' One vehicle hit and a solid PVC base cracks at the seam — always buy rubber base.'),
      h('li', null, h('strong', null, 'UV-faded color.'), ' Fluorescent orange bleaches toward pale pink in the sun. Retire and replace.'),
    ),

    h('h2', null, 'Mixed-use scenarios — when you need both'),
    h(
      'p',
      null,
      'A few real situations require both cone types side by side:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Hospital / commercial parking ramp:'),
        ' yellow cones inside the building (slip / wayfinding); orange cones outside on the ramp drive.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'School pickup/drop-off:'),
        ' fluorescent-yellow-green W11-2 + S1-1 signs at the road edge; orange traffic cones channelizing the pickup lane on the school driveway; yellow caution cones inside the entry vestibule for any wet-floor situation.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Outdoor event with food / beverage service:'),
        ' orange cones for vehicle ingress; yellow caution cones near beverage stations and ice-bath spillover.',
      ),
    ),

    h('h2', null, 'What to buy — recipes'),

    h('h3', null, 'Recipe: small-property facility-safety kit'),
    h(
      'ul',
      null,
      h('li', null, '6× yellow A-frame "CAUTION — WET FLOOR" cones, 24 in.'),
      h('li', null, '2× yellow "MEN AT WORK" or "CLEANING IN PROGRESS" A-frames.'),
    ),

    h('h3', null, 'Recipe: parking lot + road frontage kit'),
    h(
      'ul',
      null,
      h('li', null, '12× 18-in orange traffic cones (about 3 lb total) for lot routing.'),
      h('li', null, '4× 28-in orange traffic cones (about 7 lb total, 6 in and 4 in white bands) for road frontage at the driveway.'),
      h('li', null, '2× yellow "CAUTION — WET FLOOR" cones for occasional indoor spill duty.'),
    ),

    h('h3', null, 'Recipe: contractor work-zone starter kit'),
    h(
      'ul',
      null,
      h('li', null, '20× 28-in orange traffic cones, rubber base, about 7 lb total, double reflective collar.'),
      h('li', null, '6× 36-in orange traffic cones, about 10 lb total, double collar (for highway and night jobs).'),
      h('li', null, '4× yellow caution cones for crew break-area / portable-toilet / generator marking.'),
    ),

    h(
      'p',
      null,
      'For a deeper look at sizing and standards on the orange-traffic-cone side, see the ',
      h('a', { href: '/blog/traffic-safety-cones-pillar-guide' }, 'traffic safety cones complete guide'),
      ' and the ',
      h('a', { href: '/blog/road-cones-vs-traffic-cones' }, 'road cones vs. traffic cones comparison'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'What is a hazard cone?',
      a: '"Hazard cone" is a generic term. In facility safety it usually means a yellow wet-floor or caution cone (12–24 in, fold-out, no reflective collar) used to mark indoor slip / trip / fall hazards under OSHA 1910.144. In construction or road use it means a fluorescent-orange traffic cone (18–36 in, weighted rubber base) used to route vehicles under the MUTCD. The two are not interchangeable.',
    },
    {
      q: 'Are hazard cones the same as traffic cones?',
      a: 'No. Yellow hazard / caution cones are for indoor slip-hazard marking under OSHA. Orange traffic cones are for vehicle and pedestrian routing on roadways under MUTCD. A yellow cone does not meet the MUTCD color rule for road work zones.',
    },
    {
      q: 'What color are hazard cones?',
      a: 'Yellow for indoor caution / slip-hazard cones. Orange for road traffic cones. Lime is sometimes used for pedestrian-only outdoor warnings. Red is reserved for fire / emergency / no-entry. Blue for information / ADA.',
    },
    {
      q: 'Can I use a yellow hazard cone on a road?',
      a: 'No. The MUTCD requires cones in work zones to be predominantly orange, so yellow cones do not meet it.',
    },
    {
      q: 'How heavy should a hazard cone be?',
      a: 'For indoor wet-floor cones, weight is not a stability concern — they sit on a flat floor without wind. Lightweight (under 1 lb) is fine. For outdoor traffic cones, cone weight matters: as a practical guide, 3 to 5 lb for parking, 7 lb for general road work, 10 lb for faster roads, and 12 lb for freeways. The MUTCD sets no cone weight.',
    },
    {
      q: 'What size hazard cone should I buy?',
      a: 'For indoor slip hazards, a 24 in yellow A-frame is the usual pick. For parking-lot routing, use 18 in orange cones weighing about 3 lb. For road frontage, use 28 in orange cones weighing about 7 lb, with 6 in and 4 in white bands if they will be out at night. Some crews and project specs prefer 36 in cones on highways.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Pedestrian & Crowd Control', path: '/crowd-control-barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Safety Vests & Hi-Vis Apparel', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'road-cones-vs-traffic-cones',
    'traffic-safety-cones-pillar-guide',
    'parking-cones-buying-guide',
  ],
}
