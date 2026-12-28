import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "temporary barricade" (~500/mo, High comp, $20.67 bid).
 * Pillar guide structure: definitional + family overview + buying picker.
 */
export const articleTemporaryBarricadeGuide: Article = {
  slug: 'temporary-barricade-guide',
  title: 'Temporary Barricades: A Pillar Guide to the Whole Family',
  excerpt:
    'A temporary barricade is any barricade meant to be deployed and removed within hours to months — covering everything from plastic A-frames to water-filled barriers to retractable belt stanchions.',
  metaDescription:
    'Temporary barricades pillar guide — the seven main types, MUTCD compliance, when to use each, and how to size a complete short-duration setup for contractor work.',
  primaryKeyword: 'temporary barricade',
  secondaryKeywords: [
    'temporary barricades',
    'temporary fencing barricade',
    'short term barricade',
    'temporary traffic barricade',
    'temporary pedestrian barricade',
    'portable temporary barricade',
  ],
  targetVolume: 500,
  datePublished: '2026-05-18',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/temporary-barricade-guide.webp',
  heroAlt: 'Red and white temporary barricades with lights closing a road',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A temporary barricade is any barricade meant to be deployed and removed within hours to months — distinct from permanent barriers like cast-in-place concrete or fixed bollards. ',
      h('strong', null, 'The "temporary" label covers seven distinct families, from plastic A-frames to truck-deployed concrete barriers, and choosing the wrong family is the most common buying mistake in this category.'),
      ' This pillar guide walks the whole map: the seven families, the MUTCD framework that ties them together, and a buying picker by job type.',
    ),

    h('h2', null, 'What "temporary" actually means'),
    h(
      'p',
      null,
      'Temporary barricades are defined by deployability, not by structure. The criterion: can a 2-to-4 person crew install and remove the barricade with standard truck-mounted gear (no crane, no excavator) in under an hour per unit? If yes, it is temporary. If no, it is permanent infrastructure.',
    ),
    h(
      'p',
      null,
      'That criterion brings together a wide family — plastic, steel, concrete, water-filled, retractable, and event-specific designs all qualify. What they share is mobility. What they differ on is impact rating, visibility, and footprint.',
    ),

    h('h2', null, 'The seven families'),
    h(
      'p',
      null,
      "Every temporary barricade you'll encounter fits into one of these:",
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '1. MUTCD Type 1/2/3 barricades '), '— the codified family. One, two, or three rails on A-frame or post bases. Used for traffic channelizing and road closures. See ',
        h('a', { href: '/blog/barricades-types-uses-guide' }, 'Types I/II/III barricades'),
        '.'),
      h('li', null, h('strong', null, '2. Water-filled plastic barriers '), '— Jersey-shape plastic shells filled on site. Most are channelizing devices: they guide drivers and pedestrians but do not stop vehicles. See ',
        h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'water-filled barriers'),
        '.'),
      h('li', null, h('strong', null, '3. Portable concrete barriers '), "— pin-connected Jersey barriers placed by HIAB truck. Many designs are crash-tested to MASH TL-3 and used on freeway work. The rating applies to the specific design and connection, so ask for the acceptance letter."),
      h('li', null, h('strong', null, '4. A-frame / saw-horse barricades '), '— the lightest, fastest format. Single horizontal panel on hinged legs. Pedestrian and low-speed channelizing only.'),
      h('li', null, h('strong', null, '5. Bike-rack / crowd-control barricades '), '— interlocking steel grid panels. Crowd flow and event work, not vehicle protection. See ',
        h('a', { href: '/blog/crowd-control-barriers-buying-guide' }, 'crowd control barriers'),
        '.'),
      h('li', null, h('strong', null, '6. Expandable / retractable barricades '), '— accordion frames or belt stanchions. Indoor and pedestrian-corridor use, where setup speed and storage compactness matter more than impact rating.'),
      h('li', null, h('strong', null, '7. Custom / specialty '), "— low-profile airport barricades, scissor barricades, parade-specific designs. Niche applications that don't fit cleanly into the other six."),
    ),

    h('h2', null, 'MUTCD compliance: what carries through'),
    h(
      'p',
      null,
      'MUTCD Section 6K.07 (11th edition) applies to Type 1/2/3 barricades — the codified family. The other temporary families pick up MUTCD requirements selectively:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Color: orange-and-white striping at 6" alternating intervals on anything that channelizes traffic on a public road. Skipped on event-only and crowd-control units.'),
      h('li', null, 'Reflectivity: barricade rails carry retroreflective orange and white stripes. Check the project spec for the ASTM sheeting type.'),
      h('li', null, 'Lighting: warning lights are set by the plan and the state DOT. Check your state\'s MUTCD supplement.'),
      h('li', null, 'Road closures: the MUTCD says Type 3 barricades should be used to close a road, and the R11-2 ROAD CLOSED sign goes with them.'),
      h('li', null, 'Impact rating: anything meant to stop or redirect a vehicle must be a specific model tested under MASH (or NCHRP 350 for older hardware) and installed as tested. Most plastic units, filled or empty, are channelizing devices only.'),
    ),

    h('h2', null, 'Buying picker by job type'),
    h(
      'p',
      null,
      "Pick the family first, then the model within the family:",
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
          h('tr', { className: 'border-b' },
            h('th', { className: 'text-left p-2' }, 'Job'),
            h('th', { className: 'text-left p-2' }, 'Family'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Sidewalk closure, single shift'),
            h('td', { className: 'p-2' }, 'A-frame Type 1'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Residential street channelizing, 1–3 days'),
            h('td', { className: 'p-2' }, 'Type 2 (A-frame)'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Road closure with detour'),
            h('td', { className: 'p-2' }, 'Type 3 + R11-2'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Marking a pedestrian path or work area edge'),
            h('td', { className: 'p-2' }, 'Water-filled plastic'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Workers need protection from traffic'),
            h('td', { className: 'p-2' }, 'Crash-tested barrier per the plan'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Parade, race, or outdoor event'),
            h('td', { className: 'p-2' }, 'Bike-rack / crowd-control'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Indoor queue or pedestrian corridor'),
            h('td', { className: 'p-2' }, 'Retractable belt stanchion'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Storage-yard perimeter'),
            h('td', { className: 'p-2' }, 'Used concrete'),
          ),
        ),
      ),
    ),

    h('h2', null, 'Sizing a complete temporary setup'),
    h(
      'p',
      null,
      'A real temporary work zone needs more than just barricades. The full ladder, from advance warning to termination:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Advance warning area '), '— signs at 500–1,500 ft before the work zone, depending on posted speed.'),
      h('li', null, h('strong', null, 'Transition area '), '— tapered cones and channelizers, length per MUTCD taper formula. See ',
        h('a', { href: '/blog/mutcd-taper-length-formula' }, 'MUTCD taper length formula'),
        '.'),
      h('li', null, h('strong', null, 'Activity area '), '— this is where the temporary barricades live. Type 2 or Type 3 channelizing the work; a crash-tested barrier, installed as tested, if positive protection is needed.'),
      h('li', null, h('strong', null, 'Termination area '), '— tapered cones returning traffic to the open lane. END ROAD WORK sign.'),
    ),
    h(
      'p',
      null,
      'For a complete count from job geometry, the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'SiteMapPlanner'),
      ' estimates the cones, signs, barricades, and light kits from a handful of inputs.',
    ),

    h('h2', null, 'Common mistakes when buying temporary barricades'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Buying one family for every job. '), "A contractor who buys 50 Type 2 A-frames thinks they're set — but they still need bike-rack barricades for the next parade gig and crash-tested barrier when a plan calls for positive protection."),
      h('li', null, h('strong', null, 'Skipping the impact-rating question. '), "A-frames do not stop cars, and neither do most water-filled units. If workers need protection from vehicles, use a specific crash-tested model and get its acceptance letter."),
      h('li', null, h('strong', null, 'Under-spec\'ing the sheeting. '), 'Match the ASTM sheeting type to the project spec before you order. Many buyers choose Type IV for highway-adjacent work.'),
      h('li', null, h('strong', null, 'Mixing pin/connection systems. '), 'Different manufacturers use different end-connectors. Buy your barricades in pin-compatible lots so a 50-unit run actually links end-to-end.'),
      h('li', null, h('strong', null, 'Forgetting ballast. '), 'Plastic temporary barricades blow over in wind. Spec sandbags or water-filled ballast with the order; do not improvise on site.'),
    ),

    h('h2', null, 'Storage and life-cycle'),
    h(
      'p',
      null,
      "Temporary barricades live longer when stored right. Keep plastic A-frames in shade or indoors, because sun makes them brittle. Keep steel dry, and avoid tarps that trap moisture. Drain water-filled units before storage and check the shells for cracks.",
    ),
    h(
      'p',
      null,
      'Check the sheeting at night with a flashlight. If it looks dull, torn or faded and the frame is still sound, replace the sheeting.',
    ),

    h('h2', null, 'Bottom line'),
    h(
      'p',
      null,
      "Temporary barricade is a category, not a product. Map your job — speed, duration, impact exposure, pedestrian or vehicle, indoor or outdoor — to one of the seven families before shopping models. For contractor stock, the practical mix is: Type 2 A-frames, a small set of Type 3 with R11-2 panels, water-filled plastic for channelizing and perimeters, and a stack of bike-rack barricades for event side gigs. Add portable concrete only when freeway work is regular. Re-sheet every 2–3 years and the inventory pays out across many seasons.",
    ),
  ),
  faqs: [
    {
      q: 'What is a temporary barricade?',
      a: 'A temporary barricade is any barricade deployable and removable by a 2-to-4 person crew with truck-mounted gear in under an hour per unit. It covers MUTCD Type 1/2/3, water-filled plastic, portable concrete, A-frames, bike-rack panels, retractable belt stanchions, and event-specific designs.',
    },
    {
      q: 'Are temporary barricades MUTCD compliant?',
      a: 'MUTCD Section 6K.07 (11th edition) covers Type 1, 2, and 3 barricades directly, including rail size and orange-and-white retroreflective stripes. Other families have to meet the MUTCD rules for the job they do on a public road. Check the project spec for sheeting type and lights.',
    },
    {
      q: 'How long can a temporary barricade stay in place?',
      a: 'Duration is set by state DOT TTC standards, not by the barricade itself. Type 1 is short-duration (under one shift). Type 2 and Type 3 cover medium and project-length. Water-filled units and portable concrete are often left in place for a whole project. All require periodic inspection during deployment.',
    },
    {
      q: 'Do temporary barricades stop vehicles?',
      a: 'Only some. Many portable concrete barrier designs have been crash-tested. Most water-filled plastic units have not, and they are channelizing devices like barricades and cones: they guide drivers but do not stop vehicles. For protection, use a specific model tested under MASH, install it exactly as tested, and ask for the test level and acceptance letter.',
    },
    {
      q: 'When is an A-frame Type 1 plastic barricade enough?',
      a: 'For sidewalk closures, pedestrian channelizing, and low-speed daytime work. For anything else, move up to a family that matches the speed and impact exposure of the job.',
    },
  ],
  relatedProducts: [
    { label: 'Browse barricades & barriers', path: '/barricades' },
    { label: 'Browse signs & sign stands', path: '/work-zone-signs' },
    { label: 'Request a quote', path: '/contact' },
    { label: 'Build a TTC plan with SiteMapPlanner', path: '/tools/cone-taper-calculator' },
  ],
  relatedArticles: [
    'barricades-types-uses-guide',
    'water-filled-barriers-buying-guide',
    'crowd-control-barriers-buying-guide',
  ],
}
