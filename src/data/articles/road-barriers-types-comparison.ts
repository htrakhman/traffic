import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "road barriers" (~5K/mo, High comp) — pillar comparison article.
 * Differs from "traffic-barriers-types-comparison" by leading with the
 * road-context use cases (highway, secondary road, residential).
 */
export const articleRoadBarriersTypesComparison: Article = {
  slug: 'road-barriers-buying-guide',
  title: 'Road Barriers: Concrete, Plastic, Water-Filled, and Steel — Which One Do You Actually Need?',
  excerpt:
    'Road barriers fall into four practical buckets: concrete jersey, plastic jersey, water-filled, and steel guardrail. Most plastic and water-filled units only channelize traffic. Here is the decision tree for picking the right one.',
  metaDescription:
    'Road barriers compared: concrete jersey, plastic, water-filled, and steel guardrail. Which are crash barriers, which only channelize, and best uses for each.',
  primaryKeyword: 'road barriers',
  secondaryKeywords: [
    'road traffic barrier',
    'safe barriers',
    'road barriers for sale',
    'highway barriers',
    'concrete road barriers',
    'plastic road barriers',
    'water-filled road barriers',
    'jersey barriers',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-01',
  dateModified: '2026-12-27',
  readMinutes: 9,
  heroImage: '/photos/blog/road-barriers-types-comparison.webp',
  heroAlt: 'Guardrail along the outside of a curved road',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Road barriers fall into four practical categories: ',
      h('strong', null, 'concrete jersey, plastic jersey, water-filled, and steel guardrail'),
      '. The right one depends on three questions: does it have to protect people from vehicles, what test level does the project spec name, and how fast do you need to install it? ',
      'Concrete jersey is the usual choice where workers or hazards need protection from traffic, but it takes a crane to place. ',
      'Plastic jersey is a visual delineator only — it stops nothing, but installs in minutes and works for low-speed channelization. ',
      'Water-filled barriers install by hand but are slow to set up because they need water on site. Most of them, filled or empty, are channelizing devices too; only a specific model tested and accepted as a barrier, and installed as tested, counts as crash protection. ',
      'Steel guardrail is permanent infrastructure. The decision tree below maps each barrier type to the right job.',
    ),

    h('h2', null, 'The four road barrier types at a glance'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Barrier type'),
            h('th', { className: 'text-left p-2 border-b' }, 'Crash rating (MASH)'),
            h('th', { className: 'text-left p-2 border-b' }, 'Install time'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best for'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Concrete jersey'), h('td', { className: 'p-2' }, 'Tested designs available; match the project spec'), h('td', { className: 'p-2' }, 'Crane + hours'), h('td', { className: 'p-2' }, 'Long-duration work zones, freeway closures')),
          h('tr', null, h('td', { className: 'p-2' }, 'Plastic jersey (delineator)'), h('td', { className: 'p-2' }, 'None (channelizer only)'), h('td', { className: 'p-2' }, 'Minutes by hand'), h('td', { className: 'p-2' }, 'Low-speed channelization, parking lots, events')),
          h('tr', null, h('td', { className: 'p-2' }, 'Water-filled'), h('td', { className: 'p-2' }, 'None for most models; only specific models are tested'), h('td', { className: 'p-2' }, 'Hand-place + fill on site'), h('td', { className: 'p-2' }, 'Channelizing, perimeters, pedestrian routing')),
          h('tr', null, h('td', { className: 'p-2' }, 'Steel guardrail (W-beam)'), h('td', { className: 'p-2' }, 'Tested designs available; match the project spec'), h('td', { className: 'p-2' }, 'Permanent — multi-day install'), h('td', { className: 'p-2' }, 'Permanent roadside protection')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'MASH (Manual for Assessing Safety Hardware) test levels: ',
      h('strong', null, 'TL-2'),
      ' uses an impact speed of about 44 mph; ',
      h('strong', null, 'TL-3'),
      ' uses about 62 mph; ',
      h('strong', null, 'TL-4'),
      ' uses a heavier single-unit truck. A rating belongs to one exact model installed as tested, never to a whole class of barrier. The project spec or traffic control plan names the level you need.',
    ),

    h('h2', null, 'Concrete jersey barriers — the gold standard'),
    h(
      'p',
      null,
      'Concrete jersey barriers (the F-shape and the older jersey shape, both called "jersey" colloquially) are the strongest road barrier most projects will use. A 10-foot section weighs about 4,000 lb or more. The crash performance comes from the tested shape, connections, and length together, not from weight alone. The sloped face is shaped to redirect a vehicle back along the wall.',
    ),
    h(
      'p',
      null,
      'Use concrete jersey when:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'The work zone runs ≥3 days or in active traffic above 45 mph'),
      h('li', null, 'There is a hazard (drop-off, exposed worker, equipment) within the redirect zone'),
      h('li', null, 'The DOT spec calls for "positive protection"'),
    ),
    h(
      'p',
      null,
      'Drawbacks: a crane truck or boom truck to place each section, prep work on uneven ground, and more setup time than plastic.',
    ),

    h('h2', null, 'Plastic jersey barriers — channelizer, not crash protection'),
    h(
      'p',
      null,
      'A plastic jersey is jersey-shaped molded polyethylene, weighs about 65–170 lb empty per 6 ft unit, and is sometimes filled with sand or water for a little extra inertia. Plastic jersey is ',
      h('strong', null, 'not crash-rated'),
      ' — it will not stop or redirect a vehicle at any meaningful speed. Its job is purely visual: telling drivers where the lane is, where pedestrian channels run, and where parking is closed.',
    ),
    h(
      'p',
      null,
      'Use plastic jersey for:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Parking lot channelization at events'),
      h('li', null, 'Pedestrian / spectator separation at parades, races, fairs'),
      h('li', null, 'Construction-site internal channelization (separating walkways from equipment paths)'),
      h('li', null, 'Traffic shaping where no protection from vehicles is needed'),
    ),
    h(
      'p',
      null,
      'Do not use plastic jersey to protect workers or shield a hazard at any speed. MUTCD Section 6K.10 says these devices should not be used that way unless they have been tested and accepted as a barrier.',
    ),

    h('h2', null, 'Water-filled barriers: usually channelizers too'),
    h(
      'p',
      null,
      'Water-filled barriers are roto-molded polyethylene shells that get filled with water on site. Empty, a 6-foot section weighs about 65–170 lb and a two-person crew can carry it. Water adds about 8.3 lb per gallon, so filled weight is the empty weight plus gallons times 8.3. For example, a 100 lb shell holding 100 gallons weighs about 930 lb. That weight helps the unit stay in place in wind. It does not make it a crash barrier. Only specific models, tested under MASH (or NCHRP 350 for older hardware) and installed exactly as tested, may be used as a barrier.',
    ),
    h(
      'p',
      null,
      'When a water-filled unit is a good fit:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Short-duration jobs that need a clear, continuous line to guide traffic or pedestrians'),
      h('li', null, 'Site perimeters and closures where nobody is relying on the line to stop a vehicle'),
      h('li', null, 'Sites with no crane access, such as urban alleys and parking decks (check the load limit first)'),
      h('li', null, 'Curved or irregular alignments — water-filled barriers connect with pin-and-loop joints that flex into curves more easily than concrete jersey'),
    ),
    h(
      'p',
      null,
      'Caveat: ',
      h('strong', null, 'filling one does not make it a crash barrier'),
      '. If the job needs protection from vehicles, get the test level and acceptance letter for the exact model, and match the tested fill level, connection hardware, length, and anchorage. Plan for water access on site, and if the project runs through freezing weather, ask the manufacturer which antifreeze additive to use.',
    ),

    h('h2', null, 'Steel guardrail — permanent roadside protection'),
    h(
      'p',
      null,
      'W-beam steel guardrail is the permanent road barrier you see on shoulders, curves, and bridge approaches. It is installed with treated 6×8 wood or galvanized steel posts driven or set in concrete, with the W-beam itself bolted to brackets. The project plans name the tested system and how to install it.',
    ),
    h(
      'p',
      null,
      'For a contractor, steel guardrail is rarely a "buy and deploy" decision the way temporary barriers are — it is a permanent installation called for in the project plans. Where it does come up: ',
      h('strong', null, 'guardrail repair'),
      ' after a vehicle hits an existing run. Existing runs use replaceable W-beam panels, treated posts, and end-treatment systems (BCT, ET-Plus, MAX-Tension, etc.) that are spec\'d in the original install drawings. Match the existing system; do not mix end-treatment types.',
    ),

    h('h2', null, 'Decision tree: which road barrier do I buy?'),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'Does the line need to protect workers or shield a hazard from vehicles?'), ' → Yes: you need a crash-tested barrier at the level the plan calls for. → No: plastic jersey, water-filled units, or cones may be sufficient.'),
      h('li', null, h('strong', null, 'Is protection needed for a long project?'), ' → Yes: concrete jersey is the usual answer. → For channelizing only, plastic or water-filled units are faster to place and move.'),
      h('li', null, h('strong', null, 'Do you have crane / boom-truck access at the site?'), ' → Yes: concrete is on the table. → No, and protection is required: ask the engineer which tested system fits the site.'),
      h('li', null, h('strong', null, 'Is this a permanent installation in the project plans?'), ' → Yes: steel guardrail per AASHTO RDG / MASH-rated, matched to the spec. → No: temporary barrier.'),
    ),

    h('h2', null, 'Check the project spec'),
    h(
      'p',
      null,
      'Your state DOT\'s standard details and the project-specific Traffic Control Plan decide where positive protection (concrete jersey or equivalent crash-rated barrier) is required. Do not swap in a plastic or water-filled unit for a specified barrier unless the exact model is tested, accepted, and approved for the project. Section numbers in older spec versions get reorganized on each edition revision; if you cite a section by number, ',
      h('strong', null, 'confirm it against the current edition before committing'),
      '.',
    ),

    h('h2', null, 'Where road barriers fail'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Treating a water-filled unit as a crash barrier.'), ' Most are channelizers, filled or empty. Without an acceptance letter for the exact model, do not put workers behind one.'),
      h('li', null, h('strong', null, 'Plastic jersey deployed where positive protection was specified.'), ' It does not protect anyone, and an inspector can have you redo the closure.'),
      h('li', null, h('strong', null, 'Mismatched end-treatments on guardrail.'), ' Mixing a BCT terminal with an ET-Plus run violates the original crash test certification.'),
      h('li', null, h('strong', null, 'Concrete jersey placed without lateral pin connections.'), ' Connection pins between sections are part of the crash rating; missing pins = barrier units displace independently on impact.'),
    ),
  ),
  faqs: [
    {
      q: 'What is the difference between road barriers and traffic barriers?',
      a: 'They overlap heavily. "Road barriers" usually refers to barriers deployed on or alongside a road: concrete jersey, water-filled, plastic jersey, or steel guardrail. "Traffic barriers" is a slightly broader term that includes those plus crowd-control barriers and pedestrian channelizers. What matters is whether the exact model has been crash-tested and what the project spec calls for.',
    },
    {
      q: 'Are plastic road barriers crash-rated?',
      a: 'Most are not. Most plastic barriers, filled or empty, are channelizing devices that do not stop or redirect a vehicle. Only specific models tested under MASH (or NCHRP 350 for older hardware) and installed exactly as tested may be used as a barrier. Ask for the test level and acceptance letter for the exact model.',
    },
    {
      q: 'When do I use concrete jersey vs. water-filled road barriers?',
      a: 'Use concrete jersey, or another crash-tested system named in the plan, whenever the line has to protect workers or shield a hazard. Use water-filled units to guide traffic and pedestrians or mark a perimeter. They are lighter to move and need no crane, but most are not barriers in the crash sense.',
    },
    {
      q: 'Do I need a crane to install road barriers?',
      a: 'Only for concrete jersey, which is set with a crane truck. Plastic jersey is placed by hand in minutes, and water-filled units are placed by hand and then filled on site. No crane access is not a reason to swap a channelizer for a specified crash barrier, so ask the engineer which tested system fits.',
    },
    {
      q: 'How fast can I install temporary road barriers?',
      a: 'It depends on the crew and the site. Empty plastic units are placed by hand and are the fastest. Water-filled units add fill time: multiply the units by the gallons in each and divide by your flow in gallons per minute. Concrete needs a crane or loader for every section, so ask the contractor for a time.',
    },
  ],
  relatedProducts: [
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Pedestrian Control', path: '/crowd-control-barricades' },
  ],
  relatedArticles: [
    'traffic-barriers-types-comparison',
    'jersey-barricades-guide',
    'type-iii-barricade-vs-type-i-type-ii',
  ],
}
