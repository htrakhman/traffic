import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "low profile barricades" (500/mo, High comp, $41.02 bid — highest in cluster).
 * Commercial comparison structure: when to choose low-profile over standard,
 * brand/spec comparison, and price ranges.
 */
export const articleLowProfileBarricadesGuide: Article = {
  slug: 'low-profile-barricades-guide',
  title: 'Low-Profile Barricades: When You Need Them, How They Compare, and What to Buy',
  excerpt:
    'Low-profile barricades sit under 12 inches tall and are built so a snowplow or sweeper does not snag them. Here is when to choose them over standard Type II / III, how the models compare, and what to check in the project spec.',
  metaDescription:
    'Low-profile barricades sit under 12 in and are built not to snag plows or sweepers. Compare models, specs, and use cases, and see what to check against the MUTCD.',
  primaryKeyword: 'low profile barricades',
  secondaryKeywords: [
    'low profile barricade',
    'low profile traffic barriers',
    'short barricades',
    'plowable barricades',
    'sweep-friendly barricades',
    'lcd barricades',
  ],
  targetVolume: 500,
  datePublished: '2026-05-10',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/low-profile-barricades-guide.webp',
  heroAlt: 'Low yellow barricades with reflectors curving across a parking lot',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Low-profile barricades — also called LP barricades or "plowable" barricades — sit between 6 and 12 inches tall instead of the usual 24 to 48. ',
      h('strong', null, 'They exist for one main reason: a snowplow, street sweeper, or sidewalk machine can roll right over them without snagging.'),
      ' That makes them the right call for long-duration closures in winter climates, sidewalk and trail work where pedestrian-side equipment passes regularly, and any closure that needs to survive overnight without a crew on site. They can also save a contractor a full closure rebuild after the first snow event.',
    ),

    h('h2', null, 'What "low-profile" actually means'),
    h(
      'p',
      null,
      'There is no single MUTCD definition for "low-profile" — it is a market term. In practice, a low-profile barricade has three traits:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Total height under 12 inches'), ' (often 6–10 in for the lowest-profile models)'),
      h('li', null, h('strong', null, 'Wide, flat, plowable footprint'), ' — usually 36–48 inches long, sloped at the ends so a plow blade rides over rather than catching'),
      h('li', null, h('strong', null, 'High-intensity retroreflective top surface'), ' (because there is no vertical face to mount sheeting on)'),
    ),
    h(
      'p',
      null,
      'Most low-profile units are made from rotomolded polyethylene with a foam or water-fill ballast, so they survive being driven over without permanent deformation. For a water-filled model, add 8.3 lb per gallon to the empty weight. The weight keeps the unit in place; it does not make it a crash barrier.',
    ),

    h('h2', null, 'When to use low-profile barricades'),
    h('h3', null, 'Winter / snow-belt long-duration closures'),
    h(
      'p',
      null,
      'This is the original use case. A standard Type II or Type III barricade gets ripped out by the first plow that runs the route. Replacing barricades after every snow event takes more time and material than buying low-profile in the first place. Any closure that runs through the snow season is a candidate.',
    ),
    h('h3', null, 'Sidewalk and trail work where mechanical sweepers pass'),
    h(
      'p',
      null,
      'Towns and campuses that run mechanical sidewalk sweepers need barriers that the sweeper can clear. A low-profile barricade lets the sweeper run its route without contractor coordination.',
    ),
    h('h3', null, 'Long-duration closures with no overnight crew'),
    h(
      'p',
      null,
      'If you cannot have a crew on site overnight to monitor a closure, low-profile barricades reduce the surface area that a vehicle can hook on. They are harder to drag, harder to pick up, and less attractive to vandalism.',
    ),
    h('h3', null, 'Channelization on highway shoulders during construction'),
    h(
      'p',
      null,
      'Some DOTs spec low-profile units along a long shoulder closure where a Type III barricade would be a sail in highway slipstream. The flat profile gives passing trucks less to push against.',
    ),

    h('h2', null, 'When NOT to use low-profile'),
    h(
      'p',
      null,
      'Low-profile is the wrong choice for short-duration daytime work, for any closure where the warning function (visual height) matters more than survivability, and for emergency or incident-response setups where speed of deployment is the priority. A Type II or Type III barricade is faster to deploy, weighs less empty, and signals "do not enter" more clearly to pedestrians.',
    ),

    h('h2', null, 'The leading models — comparison'),
    h(
      'p',
      null,
      'Three product families dominate the low-profile market. They are not interchangeable — pick by use case.',
    ),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Model family'),
            h('th', { className: 'text-left p-2 border-b' }, 'Height'),
            h('th', { className: 'text-left p-2 border-b' }, 'Footprint'),
            h('th', { className: 'text-left p-2 border-b' }, 'Empty / Filled wt'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Plowable LP (poly, water-fill)'), h('td', { className: 'p-2' }, '8–10 in'), h('td', { className: 'p-2' }, '40–48 in'), h('td', { className: 'p-2' }, 'Check the spec sheet')),
          h('tr', null, h('td', { className: 'p-2' }, 'Sidewalk LP (rubber, solid)'), h('td', { className: 'p-2' }, '6–8 in'), h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, '60 / N-A lb')),
          h('tr', null, h('td', { className: 'p-2' }, 'Highway LP (poly, foam-fill)'), h('td', { className: 'p-2' }, '10–12 in'), h('td', { className: 'p-2' }, '48–60 in'), h('td', { className: 'p-2' }, 'Check the spec sheet')),
        ),
      ),
    ),

    h('h2', null, 'Reflectivity and visibility — the catch'),
    h(
      'p',
      null,
      'A barricade only 8 inches tall has very little vertical surface for reflective sheeting. Manufacturers compensate with high-intensity retroreflective top surfaces and side panels with diagonal stripes. Two practical points:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Headlight angle matters. '),
        'Low-profile units rely on driver headlights hitting the top reflective surface. From a low-slung sedan, the angle works fine; from a lifted truck, the headlights overshoot the barrier. Most LP installs benefit from a paired delineator post or warning sign at standard height.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Snow buries them. '),
        'Plowable barricades survive plows but plowed snow can pile high enough to bury them. Plan for a sweep-and-clear pass after major snow events, or stage taller delineators upstream to mark the closure during snow conditions.',
      ),
    ),

    h('h2', null, 'How many do I need?'),
    h(
      'p',
      null,
      'Spacing is the same as for any channelizing device on a long-duration closure: in feet, equal to the speed limit in mph for tapers; double that for tangent. So a 35 mph closure with a 200-ft work area needs roughly 6 LP units along the tangent at 70 ft spacing, plus the taper count from the ',
      h('a', { href: '/blog/mutcd-taper-length-formula' }, 'taper length guide'),
      '.',
    ),

    h('h2', null, 'When does low-profile pay off?'),
    h(
      'p',
      null,
      'The comparison to make is a low-profile purchase against one closure rebuild after a snow event. If a plow takes out 12 standard Type II barricades, you are facing:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'About 3 labor-hours of crew time to redeploy the closure'),
      h('li', null, 'Replacement of every Type II barricade the plow destroyed'),
      h('li', null, 'The same exposure again at the next snow event'),
    ),
    h(
      'p',
      null,
      'Plowable LP units are a one-time purchase that stays in place through the season, so the case for them gets stronger with every storm the closure has to survive.',
    ),

    h('h2', null, 'A starting kit for winter closures'),
    h(
      'ul',
      null,
      h('li', null, '12× plowable poly LP units, water-fill, 8–10 in tall — for road closures that survive plowing'),
      h('li', null, '6× rubber sidewalk LP units, 6–8 in — for sidewalk closures that take mechanical sweepers'),
      h('li', null, '24× delineator posts at standard height, paired with the LP units to give headlights a target above plow snow line'),
    ),
    h(
      'p',
      null,
      'Barricade types are listed on the ',
      h('a', { href: '/barricades' }, 'barricades page'),
      '.',
    ),

    h('h2', null, 'Quick decision checklist'),
    h(
      'ul',
      null,
      h('li', null, 'Closure runs more than one shift overnight? → consider LP'),
      h('li', null, 'Snow / plow risk during the closure window? → LP, no question'),
      h('li', null, 'Sidewalk closure on a sweeper route? → sidewalk-spec LP'),
      h('li', null, 'Daytime, single-shift, contained crew? → standard Type II or Type III is faster to deploy'),
      h('li', null, 'Need to read clearly to pedestrians on foot? → standard barricade (taller visual height)'),
    ),
  ),
  faqs: [
    {
      q: 'Are low-profile barricades MUTCD-compliant?',
      a: 'It depends on the model and the use. The MUTCD does not define a low-profile barricade category. A unit this short does not match the rail layout of a Type I, II, or III barricade, so check with the project engineer and the project spec before you count it as a required device. Ask the manufacturer which device class the model is sold under.',
    },
    {
      q: 'Can a snowplow really drive over a low-profile barricade?',
      a: 'Yes — the plowable models are designed exactly for that. The barricade is sloped at the ends, the body deforms slightly under the plow, and a water- or foam-filled core keeps it stable but compressible. After the plow passes, the unit returns to its standard shape.',
    },
    {
      q: 'How do I choose between plowable, sidewalk, and highway low-profile units?',
      a: 'Match the unit to what will pass over or beside it. Plowable poly units (8–10 in tall, water-fill) suit road closures that have to survive plowing. Solid rubber units (6–8 in tall) suit sidewalk closures on a mechanical sweeper route. Highway units (10–12 in tall, foam-fill, 48–60 in footprint) suit long shoulder closures. None of them is crash protection unless that exact model was tested and accepted as a barrier.',
    },
    {
      q: 'Can I use low-profile barricades on a freeway?',
      a: 'Some DOTs permit specific LP models on shoulder closures, so check the project TCP. For lane closures on a freeway, drums or Type III barricades are the usual choice because height matters at freeway speeds. LP models are most common on long-duration shoulder work.',
    },
    {
      q: 'Do low-profile barricades replace cones?',
      a: 'No — they complement cones. A long-duration closure typically uses cones or drums on the active taper and LP barricades along the static perimeter or tangent where the gear has to survive overnight without a crew. Mixing channelizers by role is normal.',
    },
  ],
  relatedProducts: [
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Site Map Planner', path: '/tools/cone-taper-calculator' },
  ],
  relatedArticles: [
    'barricades-types-uses-guide',
    'water-filled-barriers-buying-guide',
    'mutcd-taper-length-formula',
  ],
}
