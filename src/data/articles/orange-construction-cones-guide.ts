import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "orange construction cones" (~5K/mo, High comp, $9.89 bid).
 * Definitional / what-is-X structure: explains WHY orange, what makes a
 * "construction" cone different from a parking-lot cone, and the sizing
 * rules. Bridges to the buying guide and the cones category.
 */
export const articleOrangeConstructionConesGuide: Article = {
  slug: 'orange-construction-cones-guide',
  title: 'Orange Construction Cones: What They Are, Why They\'re Orange, and Which Size to Use',
  excerpt:
    'Orange construction cones are not just orange-colored versions of regular cones — the MUTCD sets rules for color, height, and reflective bands at night. Here is what makes a cone "construction-grade" and which sizes fit which jobs.',
  metaDescription:
    'Orange construction cones explained: why fluorescent orange, what MUTCD requires, sizing by speed, and what makes a cone construction-grade.',
  primaryKeyword: 'orange construction cones',
  secondaryKeywords: [
    'construction cones',
    'orange cones',
    'orange traffic cones',
    'construction cone color',
    'fluorescent orange cone',
    'construction safety cones',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-19',
  dateModified: '2026-12-27',
  readMinutes: 6,
  heroImage: '/photos/blog/orange-construction-cones-guide.webp',
  heroAlt: 'Worn orange construction cones next to broken concrete',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'An "orange construction cone" is a flexible, weighted-base, fluorescent-orange channelizing device used to mark work zones, lane closures, and roadway hazards. ',
      h('strong', null, 'The orange color is not a styling choice — it is mandated by the federal MUTCD (Manual on Uniform Traffic Control Devices)'),
      ' as the color humans see fastest against asphalt, concrete, and roadside vegetation. Below is what makes a cone genuinely construction-grade versus a cone that just happens to be orange.',
    ),

    h('h2', null, 'Why orange? The visibility science'),
    h(
      'p',
      null,
      'Fluorescent orange stands out against the three backgrounds where road work happens most: asphalt gray, concrete white, and grass green. The MUTCD requires cones in work zones to be predominantly orange.',
    ),
    h(
      'p',
      null,
      'Most road cones are fluorescent orange, not plain orange. The "fluorescent" treatment means the cone re-emits absorbed UV light as additional visible orange, which makes the cone look brighter in daylight than plain orange paint. That\'s what gives construction cones their almost glowing appearance on a sunny day.',
    ),

    h('h2', null, 'What makes a cone "construction-grade" vs. just orange'),
    h(
      'p',
      null,
      'A cone qualifies as a construction cone (a "channelizing device" in MUTCD language) when it gets four things right. The first three come from the MUTCD, and the fourth is practical:',
    ),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'Color: '), 'Predominantly orange in work zones. Retire sun-faded cones.'),
      h('li', null, h('strong', null, 'Height: '), 'At least 18 inches by day on low-speed roads (40 mph and below). At least 28 inches on high-speed roads (45 mph and up) and for all night use. The MUTCD does not require 36 inches at any speed.'),
      h('li', null, h('strong', null, 'Reflective collar: '), 'At night the cone must be retroreflective or lighted. On 28 to 36 inch cones: a 6-inch white band 3 to 4 inches from the top and a 4-inch white band about 2 inches below it. Check the project spec for the sheeting type.'),
      h('li', null, h('strong', null, 'Cone weight: '), 'Heavy enough to stay upright in the wind blast from passing vehicles. The MUTCD sets no number. Many crews use 7 lb on local roads and 10–12 lb for highway work.'),
    ),
    h(
      'p',
      null,
      'A cone that misses the color, height, or night-band rules does not belong in a road work zone. It can still mark a tripping hazard in a garage.',
    ),

    h('h2', null, 'The three sizes you will see on a construction site'),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h(
          'thead',
          null,
          h('tr', null,
            h('th', { className: 'text-left p-2 border-b' }, 'Size'),
            h('th', { className: 'text-left p-2 border-b' }, 'Where it\'s used'),
            h('th', { className: 'text-left p-2 border-b' }, 'Typical base'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, '18 in'), h('td', { className: 'p-2' }, 'Parking lots, sidewalks, daytime work on low-speed roads'), h('td', { className: 'p-2' }, '3–4 lb')),
          h('tr', null, h('td', { className: 'p-2' }, '28 in'), h('td', { className: 'p-2' }, 'Most roadway work, any speed, day or night with bands'), h('td', { className: 'p-2' }, '7–10 lb')),
          h('tr', null, h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, 'Highway and night work where more visibility is wanted'), h('td', { className: 'p-2' }, '10–12 lb')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'The 28-inch is the workhorse — it covers most roadway work. Keep 36-inch cones for higher-speed jobs, night work, or whenever a state DOT or municipal engineer requires them by spec.',
    ),

    h('h2', null, 'Orange vs. fluorescent pink: what the second color means'),
    h(
      'p',
      null,
      'You may see fluorescent pink cones at ',
      h('em', null, 'incident-response'),
      ' work zones — crash scenes, emergency response, unplanned events. Construction cones stay orange. Pink cones are typically issued to fire, EMS, and state police. If you are a contractor, you should be buying orange. Pink cones do not meet the MUTCD color rule for work zones, which is predominantly orange.',
    ),

    h('h2', null, 'How long does a construction cone actually last?'),
    h(
      'p',
      null,
      'There is no set life. It depends on sun, storage and how often the cones are hit. What wears out:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Faded color.'), ' Sunlight breaks down fluorescent orange. Indoor or covered storage slows it.'),
      h('li', null, h('strong', null, 'Peeling reflective.'), ' Collars can lift at the edges or lose brightness. Check them at night with a flashlight.'),
      h('li', null, h('strong', null, 'Cracked body.'), ' Recycled PVC cones crack in cold weather (below 20°F) after 2–3 winters. TPE rubber cones survive 5+ winters.'),
      h('li', null, h('strong', null, 'Damaged base.'), ' Most bases are field-replaceable. Don\'t throw away a cone with a broken base — buy replacement bases.'),
    ),
    h(
      'p',
      null,
      'Inspect cones at the start of every season. A faded or peeling cone gives drivers less warning, and a state DOT inspector can flag them on a work-zone audit.',
    ),

    h('h2', null, 'When orange cones are NOT enough'),
    h(
      'p',
      null,
      'Orange construction cones are channelizing devices. They tell drivers where to go but do not physically stop a vehicle. Where workers or pedestrians need protection from vehicles, use a crash-tested barrier, installed as tested. Many ',
      h('a', { href: '/blog/jersey-barriers-for-sale-near-me' }, 'concrete Jersey barriers'),
      ' have been tested. Most ',
      h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'water-filled barriers'),
      ' have not, and they only guide traffic, as cones do.',
    ),
    h(
      'p',
      null,
      'For mixed work zones, plan a layered approach: drums on the taper, cones along the tangent, and a barrier between the work area and traffic. The ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'SiteMapPlanner'),
      ' drafts a layout from the road speed and length.',
    ),

    h('h2', null, 'A starter inventory for a new contractor'),
    h(
      'p',
      null,
      'If you are buying your first set, this is a realistic starter inventory for utility, paving, or excavation work:',
    ),
    h(
      'ul',
      null,
      h('li', null, '50 × 28-inch double-collar TPE rubber cones, about 10 lb total. The everyday workhorse.'),
      h('li', null, '12 × 36-inch double-collar cones, about 12 lb total. For higher-speed jobs and night work.'),
      h('li', null, '6 × cone bars (4-ft, retro-reflective). Span two cones to block a pedestrian path.'),
      h('li', null, '12 × cone-mountable flashing LEDs for nighttime visibility.'),
      h('li', null, 'Cone storage rack for the back of the truck so the bases stay dry.'),
    ),
  ),
  faqs: [
    {
      q: 'Why are construction cones orange and not red or yellow?',
      a: 'Orange stands out against asphalt, concrete, and grass, the three backgrounds where construction happens most. The MUTCD requires cones in work zones to be predominantly orange.',
    },
    {
      q: 'Are orange construction cones the same as orange traffic cones?',
      a: 'Yes. The terms are interchangeable in everyday use. Both describe the MUTCD channelizing device used to mark work zones, lane closures, and hazards. Same cone, same standards.',
    },
    {
      q: 'Can I use orange parking-lot cones on a road?',
      a: 'No. Parking-lot cones are usually 18 inches with a lightweight base and no reflective collar — the MUTCD allows an 18-inch cone only by day on low-speed roads, and a light base can blow over in passing-truck wind blast.',
    },
    {
      q: 'How many orange cones do I need to close a lane?',
      a: 'A typical short-duration lane closure on a 40-mph road needs about 20–30 cones with spares (taper plus tangent). Higher-speed roads have much longer tapers, so work out the count from the taper formula and consider mixing in drums.',
    },
    {
      q: 'Do orange construction cones expire?',
      a: 'They do not have a formal expiration, but it is good practice to retire cones when the fluorescent color has visibly faded or the reflective collar shows peeling, cracking, or significant dirt staining.',
    },
    {
      q: 'Are pink cones replacing orange cones?',
      a: 'No. The MUTCD requires cones in work zones to be predominantly orange. Some fire, EMS, and police agencies use pink cones at incident scenes.',
    },
  ],
  relatedProducts: [
    { label: 'Orange Construction Cones', path: '/traffic-cones-for-sale' },
    { label: 'Cone Lights & Beacons', path: '/traffic-cones-for-sale' },
    { label: 'Drums & Channelizers', path: '/channelizing-drums' },
  ],
  relatedArticles: [
    'road-cones-for-sale-buying-guide',
    'orange-cones-explained',
    'road-cones-vs-traffic-cones',
  ],
}
