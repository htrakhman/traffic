import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "construction barricade" (~500/mo, High comp, $19.54 bid).
 * Pillar / definitional. Disambiguates the term, walks MUTCD Type I/II/III,
 * water-filled, and pedestrian variants, and gives a buying playbook.
 */
export const articleConstructionBarricadeGuide: Article = {
  slug: 'construction-barricade-guide',
  title: 'Construction Barricade: Types, MUTCD Rules, and What to Actually Buy',
  excerpt:
    '"Construction barricade" is a catch-all that covers four very different products: Type I, Type II, Type III, and water-filled plastic units. They do different jobs, and only a tested barrier protects workers. Here is how to tell them apart.',
  metaDescription:
    'Construction barricades: Type I, II, III, A-frame, and water-filled units explained, with MUTCD rules, where each fits, and what to buy for road work.',
  primaryKeyword: 'construction barricade',
  secondaryKeywords: [
    'construction barricades',
    'barricade traffic',
    'barricade for traffic',
    'safety barricade',
    'road construction barricade',
    'work zone barricade',
  ],
  targetVolume: 500,
  datePublished: '2026-05-11',
  dateModified: '2026-12-28',
  readMinutes: 8,
  heroImage: '/photos/blog/construction-barricade-guide.webp',
  heroAlt: 'Orange plastic barricades around an excavator on a street dig',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      '"Construction barricade" is the umbrella term contractors and procurement folks use for anything that physically blocks or channels traffic on a job site. ',
      h('strong', null, 'In practice it covers four distinct products: Type I, Type II, Type III, and water-filled plastic units, each suited to a different job.'),
      ' This is the working sort, with the buy recommendations underneath.',
    ),

    h('h2', null, 'What "construction barricade" actually means in the MUTCD'),
    h(
      'p',
      null,
      'The federal Manual on Uniform Traffic Control Devices (MUTCD) does not use the phrase "construction barricade" anywhere. The term lives in catalog language and contractor speech. The MUTCD calls these devices ',
      h('em', null, 'channelizing devices'),
      ' (cones, drums, tubular markers) when they guide traffic, and ',
      h('em', null, 'barricades'),
      ' (Type I, II, III) when they close off a hazard. A "construction barricade" in most procurement contexts is one of the three Type classes — typically a rail-and-stripe device that closes a lane, a sidewalk, or an open trench during active work.',
    ),
    h(
      'p',
      null,
      'For a full breakdown of MUTCD Section 6K.07 and the type classes, see the ',
      h('a', { href: '/blog/type-iii-barricade-vs-type-i-type-ii' }, 'Type I vs II vs III comparison'),
      ' — that article is the technical companion to this one.',
    ),

    h('h2', null, 'The four products that get called "construction barricade"'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Type'),
            h('th', { className: 'text-left p-2 border-b' }, 'Profile'),
            h('th', { className: 'text-left p-2 border-b' }, 'Typical use'),
            h('th', { className: 'text-left p-2 border-b' }, 'Road speed'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Type I'), h('td', { className: 'p-2' }, 'Single 8" reflective rail, A-frame'), h('td', { className: 'p-2' }, 'Sidewalks, low-speed lanes'), h('td', { className: 'p-2' }, 'Low-speed roads')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type II'), h('td', { className: 'p-2' }, 'Two 8" rails stacked'), h('td', { className: 'p-2' }, 'More visible channelization'), h('td', { className: 'p-2' }, 'Any, including high-speed roads')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type III'), h('td', { className: 'p-2' }, 'Three 8" rails, 4–8 ft wide'), h('td', { className: 'p-2' }, 'Road closures, detours'), h('td', { className: 'p-2' }, 'Any, including high-speed roads')),
          h('tr', null, h('td', { className: 'p-2' }, 'Water-filled'), h('td', { className: 'p-2' }, 'Plastic shell, weight depends on fill'), h('td', { className: 'p-2' }, 'Continuous channelizing line'), h('td', { className: 'p-2' }, 'Check the model spec sheet')),
        ),
      ),
    ),

    h('h2', null, 'Picking the right one — a 30-second decision tree'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Sidewalk or pedestrian path closure on a low-speed road:'), ' Type I or A-frame. Plastic is fine. Cheap and stackable.'),
      h('li', null, h('strong', null, 'Lane closure on a 25–35 mph collector, daytime only:'), ' Type I or Type II. Two rails give extra visibility against parked-car backgrounds.'),
      h('li', null, h('strong', null, 'Any road closure or detour route:'), ' Type III, ballasted the way the manufacturer specifies.'),
      h('li', null, h('strong', null, 'The engineer calls for positive protection:'), ' A longitudinal barrier with a crash-test acceptance letter for the road speed, installed exactly as tested. Do not use a water-filled plastic unit for this unless that exact model has been tested and accepted as a barrier.'),
      h('li', null, h('strong', null, 'Crowd or event control (no vehicles):'), ' Bike-rack or pedestrian barriers — not the same product class. See the ',
        h('a', { href: '/blog/crowd-control-barriers-buying-guide' }, 'crowd-control barriers guide'),
        '.',
      ),
    ),

    h('h2', null, 'Materials — what to pay for and what to skip'),
    h('h3', null, 'Plastic (HDPE / polyethylene)'),
    h(
      'p',
      null,
      'Lightweight (many are about 12–19 lb) and stackable. Plastic Type I and Type II barricades are the workhorse for short-duration work — one person can set them out of a pickup bed. Downside: they slide or tip in wind unless ballasted. Always add a sandbag at the base on any windy day.',
    ),
    h('h3', null, 'Steel and aluminum'),
    h(
      'p',
      null,
      'Steel A-frames take rough handling well, but they rust at the rail attachments and they are heavy enough that a single contractor will not load 20 in a day. Aluminum is the middle ground — same weight as plastic, lasts longer, costs more. For a fleet that lives outside year-round, aluminum or steel wins on total cost of ownership; for jobs where you redeploy weekly, plastic is faster.',
    ),
    h('h3', null, 'Water-filled plastic units'),
    h(
      'p',
      null,
      'Many of these are around 80 lb of HDPE when empty. Water adds 8.3 lb per gallon, so a unit that holds 55 gallons weighs about 537 lb filled. That weight does not make it a crash barrier. Most of these units, filled or empty, are channelizing devices that guide drivers and do not stop vehicles or protect workers. If an engineer has specified "positive protection", use only a model tested under MASH (or NCHRP 350 for older hardware), installed exactly as tested, and get its test level and acceptance letter. See the ',
      h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'water-filled barriers guide'),
      ' for the install math.',
    ),

    h('h2', null, 'Reflectivity: the spec to check first'),
    h(
      'p',
      null,
      'Barricade rails carry orange and white stripes, 6 inches wide at 45 degrees, and rails used at night need to be retroreflective. The grade is set by the project spec: ASTM Type IV high-intensity prismatic is common, and some specs ask for a higher grade on freeways. Replace any barricade where the sheeting is lifting, faded, or too dirty to read at night.',
    ),

    h('h2', null, 'Anchoring — wind and stray drivers'),
    h(
      'p',
      null,
      'No construction barricade stands up to wind or vehicle slipstream without ballast. Practical rules:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Type I / II:'), ' A 25-lb sandbag on the base is a common choice on windy days or close to moving traffic.'),
      h('li', null, h('strong', null, 'Type III:'), ' Sandbags or other ballast as the manufacturer specifies. Ask whether the ballast was part of the crash-tested setup.'),
      h('li', null, h('strong', null, 'Water-filled unit:'), ' Fill it to the level the manufacturer specifies. An empty unit can blow or slide out of line. Filling it adds ballast, not crash protection.'),
    ),

    h('h2', null, 'What a small contractor\'s working set looks like'),
    h(
      'p',
      null,
      'For a contractor outfitting a working set for typical road and utility jobs:',
    ),
    h(
      'ul',
      null,
      h('li', null, '12× Type I plastic A-frame barricades with Type IV sheeting — sidewalks, low-speed lane closures'),
      h('li', null, '6× Type III 8-ft plastic barricades with sandbag tabs — road closures and detours'),
      h('li', null, '4× water-filled channelizing units for long-duration closures'),
      h('li', null, '20× 25-lb sandbags pre-filled with sand for ballast'),
    ),
    h(
      'p',
      null,
      'The types covered here are listed on the ',
      h('a', { href: '/barricades' }, 'barricades and barriers page'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'What is a construction barricade?',
      a: 'A construction barricade is a rail-and-stripe device used to close or channel traffic around active work. The MUTCD classifies them as Type I (single rail), Type II (two rails), or Type III (three rails, used to close a road). Water-filled plastic units are sometimes called barricades too, but most of them are channelizing devices, not barriers.',
    },
    {
      q: 'Are plastic construction barricades MUTCD-compliant?',
      a: 'They can be. The MUTCD sets rail size, stripe pattern, and color in Section 6K.07, not the material. Check the rail dimensions, the 45-degree orange and white stripes, the sheeting named in the project spec, and that the unit is ballasted against wind.',
    },
    {
      q: 'Which type of construction barricade do I need for a road closure?',
      a: 'Type III. It has three reflective rails, commonly runs 4–8 ft wide, and should be used to close a road. Type I suits low-speed roads, and Type II or III suits high-speed roads. If the plan calls for positive protection, you need a tested barrier system instead.',
    },
    {
      q: 'What is the difference between a barricade and a barrier?',
      a: 'A barricade is a visual, channelizing device. It tells drivers a lane is closed but does not physically stop a vehicle. A barrier is a system, usually concrete or steel, that was crash tested to contain or redirect a vehicle. Most water-filled plastic units are channelizing devices, not barriers. When an engineer specifies "positive protection" on a TCP, you need a tested barrier, not a barricade.',
    },
    {
      q: 'Do construction barricades need to be anchored?',
      a: 'In practice, yes. A 25-lb sandbag is a common choice for Type I and II near traffic or in wind. Ballast a Type III the way the manufacturer specifies. Fill water-filled units to the specified level so they stay in line, and remember that water is ballast, not crash protection.',
    },
    {
      q: 'Can I use construction barricades for crowd control at an event?',
      a: 'You can, but it is the wrong tool. Bike-rack / pedestrian barriers interlock and are sized for crowd containment; Type I barricades are sized for traffic channelization and tip easily when leaned on. For events, use a pedestrian / crowd-control barrier. For work zones with no pedestrian crowd, use a construction barricade.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
  ],
  relatedArticles: [
    'type-iii-barricade-vs-type-i-type-ii',
    'water-filled-barriers-buying-guide',
    'plastic-barricades-pillar-guide',
  ],
}
