import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "safe barriers" / "safety barriers" (~5,000/mo, High comp, $26.71 bid).
 * Pillar guide structure: maps the entire safety-barrier category by hazard
 * profile (vehicle, pedestrian, fall, crowd, work-zone) so a buyer can land
 * the right SKU in one visit. Buy/sell framing only — the copy never mentions alternative acquisition models.
 */
export const articleSafeBarriersPillarGuide: Article = {
  slug: 'safe-barriers-pillar-guide',
  title: 'Safe Barriers: A Buyer\'s Pillar Guide to Vehicle, Pedestrian, Fall, and Work-Zone Protection',
  excerpt:
    '"Safe barriers" is a category, not a product. The right one depends on what you\'re protecting against — a 55 MPH errant vehicle, a wandering pedestrian, an open trench, or a crowd at a festival. This guide maps the five hazard profiles to the SKUs that solve them.',
  metaDescription:
    'Safe barriers buying guide: pick the right vehicle, pedestrian, fall-protection, crowd, or work-zone barrier.',
  primaryKeyword: 'safe barriers',
  secondaryKeywords: [
    'safety barriers',
    'safety barrier types',
    'protective barriers',
    'safety barrier system',
    'jobsite safety barriers',
    'highway safety barriers',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-09',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/safe-barriers-pillar-guide.webp',
  heroAlt: 'Metal barriers with roadwork and no entry signs around a muddy work area',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'Safe barriers fall into five buying buckets:'),
      ' vehicle-impact, pedestrian-channelizing, fall-protection edge, crowd-control, and work-zone temporary. Each has its own MUTCD or ANSI/OSHA reference and its own crashworthiness class, and prices vary widely between them. If you buy from the wrong bucket, you either over-pay for steel you didn\'t need or — far worse — install a cosmetic plastic fence in front of a real impact threat. This guide tells you which bucket your job lives in and what spec to ask for inside it.',
    ),

    h('h2', null, 'The decision question: what is the threat?'),
    h(
      'p',
      null,
      'Every safety-barrier purchase starts with one question — what specific failure are you preventing? Walk through these in order and stop at the first that matches your job:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'A moving vehicle could leave the travel lane and hit a person or structure.'), ' You need a vehicle-impact barrier with a crash-test level that matches the project spec.'),
      h('li', null, h('strong', null, 'A person on foot could wander into a hazard'), ' (open trench, active machinery, fresh concrete, electric panel). You need a pedestrian channelizing barrier — typically Type II/III barricades, plastic chain fence, or modular pedestrian barricade.'),
      h('li', null, h('strong', null, 'A worker could fall from height'), ' (roof edge, mezzanine, scaffolding, excavation edge). You need an OSHA-compliant guardrail or another fall protection system. A barricade is not a substitute.'),
      h('li', null, h('strong', null, 'A crowd at an event could surge into a stage, parade route, or restricted area.'), ' You need crowd-control barriers (bike-rack style or interlocking steel) — not vehicle-impact barriers, which are overbuilt for crowd loads.'),
      h('li', null, h('strong', null, 'A short-duration work zone needs visible separation between traffic and workers.'), ' If the job is only to guide traffic, use MUTCD channelizing devices such as cones, drums, barricades, or plastic units. If workers need protection from vehicles, you need a crash-tested barrier.'),
    ),
    h(
      'p',
      null,
      'Half of bad barrier purchases come from skipping this step. A water-filled plastic barrier looks substantial, but most are channelizing devices that will not stop a vehicle. A 6-foot bike-rack barricade looks like a fence; it will not catch a worker stepping back off a roof. Match the SKU to the threat.',
    ),

    h('h2', null, 'Bucket 1 — vehicle-impact safe barriers'),
    h(
      'p',
      null,
      'Vehicle-impact barriers are tested under MASH (Manual for Assessing Safety Hardware), the current crash-test standard for roadside hardware. The Test Levels are:',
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
            h('th', { className: 'text-left p-2 border-b' }, 'MASH level'),
            h('th', { className: 'text-left p-2 border-b' }, 'Test vehicle'),
            h('th', { className: 'text-left p-2 border-b' }, 'Test speed'),
            h('th', { className: 'text-left p-2 border-b' }, 'What sets it apart'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'TL-1'), h('td', { className: 'p-2' }, '2,425 lb passenger car'), h('td', { className: 'p-2' }, '31 MPH'), h('td', { className: 'p-2' }, 'Lowest test speed')),
          h('tr', null, h('td', { className: 'p-2' }, 'TL-2'), h('td', { className: 'p-2' }, '2,425 lb car'), h('td', { className: 'p-2' }, '44 MPH'), h('td', { className: 'p-2' }, 'Middle test speed')),
          h('tr', null, h('td', { className: 'p-2' }, 'TL-3'), h('td', { className: 'p-2' }, '4,950 lb pickup'), h('td', { className: 'p-2' }, '62 MPH'), h('td', { className: 'p-2' }, 'Highest speed of the first three levels')),
          h('tr', null, h('td', { className: 'p-2' }, 'TL-4'), h('td', { className: 'p-2' }, '22,000 lb single-unit truck'), h('td', { className: 'p-2' }, '56 MPH'), h('td', { className: 'p-2' }, 'Adds a single-unit truck')),
          h('tr', null, h('td', { className: 'p-2' }, 'TL-5'), h('td', { className: 'p-2' }, '79,300 lb tractor-van trailer'), h('td', { className: 'p-2' }, '50 MPH'), h('td', { className: 'p-2' }, 'Adds a tractor-van trailer')),
          h('tr', null, h('td', { className: 'p-2' }, 'TL-6'), h('td', { className: 'p-2' }, '79,300 lb tractor-tank trailer'), h('td', { className: 'p-2' }, '50 MPH'), h('td', { className: 'p-2' }, 'Adds a tractor-tank trailer')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Common SKUs in this bucket: precast concrete jersey barriers, steel guardrail, and high-tension cable barrier, each in tested designs. Most plastic and water-filled barriers do not belong here. Filled or empty, they are channelizing devices. Only specific models tested under MASH (or NCHRP 350 for older hardware) may be used as a barrier, only up to the tested level, and only when installed exactly as tested: fill level, connection hardware, length, and anchorage. Get the test level and acceptance letter for the exact model.',
    ),

    h('h2', null, 'Bucket 2 — pedestrian channelizing barriers'),
    h(
      'p',
      null,
      'Pedestrian barriers separate people on foot from a hazard. MUTCD Part 6 covers pedestrian channelizing devices in work zones, and the accessibility guidelines for public rights-of-way (PROWAG) cover edges that people who use a cane can detect. Check the project spec for the exact rail dimensions. The common pedestrian barrier SKUs:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Type II/III barricades'), ' — used to close pedestrian routes around an excavation or sidewalk demolition.'),
      h('li', null, h('strong', null, 'Modular plastic pedestrian barricade'), ' (e.g., ADA-compliant longitudinal channelizers) — interlocking 6–8 ft sections with detectable bottom rail.'),
      h('li', null, h('strong', null, 'Plastic chain or temporary fence'), ' — fine for low-stakes containment (paint-drying floor) but NOT acceptable as the only separation from a fall hazard or live traffic.'),
      h('li', null, h('strong', null, 'Bike-rack pedestrian barriers'), ' — fast deploy, repositionable, with bottom rail kits available for cane detection.'),
    ),
    h(
      'p',
      null,
      'See the ',
      h('a', { href: '/blog/pedestrian-barriers-guide' }, 'pedestrian barriers guide'),
      ' for more on pedestrian channelizing and bottom rails.',
    ),

    h('h2', null, 'Bucket 3 — fall-protection edge barriers'),
    h(
      'p',
      null,
      'Fall-protection barriers protect workers (or, on roof-edge work, the public below) from edge falls of 4 ft or more (general industry, OSHA 1910.28) or 6 ft or more (construction, OSHA 1926.501). The barrier itself must be a guardrail system meeting OSHA 1926.502(b): top rail 39–45 inches, midrail at half height, capable of withstanding 200 lb of force applied outward and downward at the top edge.',
    ),
    h(
      'p',
      null,
      'Common SKUs: counterweighted free-standing roof guardrail (no penetration of the membrane), parapet-mount steel guardrail, scaffold guardrail kits, and trench / excavation guardrail with toe-board. Plastic deck-edge fence is NOT compliant — it does not pass the 200 lb point-load test. Don\'t confuse fall-protection guardrail with pedestrian or crowd barriers; the load case is fundamentally different.',
    ),

    h('h2', null, 'Bucket 4 — crowd-control barriers'),
    h(
      'p',
      null,
      'Crowd-control barriers (bike-rack barricades, interlocking steel barricades, French-style mojo barriers) are designed for repeated lateral pressure from people, not impact from vehicles. They\'re sold by the foot — typical event setups run 8 ft sections of bike-rack-style barricade weighing about 33–44 lb each, interlocking through hooks and slots. Material is hot-dipped galvanized or powder-coated steel; aluminum versions are lighter to carry. For a crowd that may push, such as a stage front, use a stage barrier made for that load.',
    ),
    h(
      'p',
      null,
      'For high-energy events (festivals, marathons, motorsport pit lane), step up to ',
      h('a', { href: '/crowd-control-barricades' }, 'mojo / interlocking steel crowd barriers'),
      '. For ordinary line management (museum queue, concert ingress) bike-rack is fine. See the ',
      h('a', { href: '/blog/crowd-control-barriers-buying-guide' }, 'crowd-control barriers buying guide'),
      ' for the full sizing matrix.',
    ),

    h('h2', null, 'Bucket 5 — work-zone temporary barriers'),
    h(
      'p',
      null,
      'Work-zone barriers protect both the worker and the traveling public during temporary traffic-control operations. The MUTCD (Part 6) and the AASHTO Roadside Design Guide both reference these. Common SKUs:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Concrete jersey barriers'), ': the usual choice where workers need protection, in 10-ft or 20-ft sections. Match the tested design to the project spec.'),
      h('li', null, h('strong', null, 'Water-filled plastic barriers'), ': most models are channelizing devices for guiding traffic and pedestrians. Use one as a barrier only if the exact model is tested, accepted, and installed as tested.'),
      h('li', null, h('strong', null, 'Steel barriers'), ' (e.g., portable steel barriers) — middle ground on weight and protection.'),
      h('li', null, h('strong', null, 'Type III barricades + drum / cone channelization'), ': for work where protection from vehicles is not required.'),
    ),

    h('h2', null, 'Common buying mistakes'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Cosmetic plastic in front of real impact risk.'), ' Plastic barriers, filled or empty, and bike-rack barricades are visible, but most will not stop a vehicle.'),
      h('li', null, h('strong', null, 'Wrong MASH test level for the design speed.'), ' A barrier tested at a lower speed than the road carries gives false confidence. Match the test level to the project spec.'),
      h('li', null, h('strong', null, 'No ADA bottom rail on pedestrian barriers near a sidewalk closure.'), ' People who use a cane need a detectable bottom edge to follow. Check the project spec for the rail height.'),
      h('li', null, h('strong', null, 'Counterweight roof guardrail without checking the membrane spec.'), ' Some single-ply roofs require pad isolation under counterweight feet, which adds to the install cost.'),
      h('li', null, h('strong', null, 'Buying steel crowd barricade for a vehicle-protection job.'), ' Crowd barriers are not vehicle-rated; a panel van will go through them.'),
    ),
  ),
  faqs: [
    {
      q: 'What is a safe barrier?',
      a: 'A "safe barrier" is any structure that prevents a defined hazard from reaching a person or asset. There is no single product called a safe barrier — the category covers vehicle-impact barriers (MASH-rated), pedestrian channelizing barriers, fall-protection edge guardrail (OSHA 1926.502), crowd-control barriers, and work-zone temporary barriers. Pick the bucket by the hazard you are protecting against.',
    },
    {
      q: 'Are water-filled plastic barriers safe for highway work zones?',
      a: 'Most are not. Most plastic barriers, filled or empty, are channelizing devices that do not protect workers or stop vehicles. Only specific models tested under MASH (or NCHRP 350 for older hardware) and installed exactly as tested may be used as a barrier, up to the tested level. Ask for the test level and acceptance letter for the exact model.',
    },
    {
      q: 'What is the difference between a barrier and a barricade?',
      a: 'A barricade is a striped, sign-style channelizing device (Type I, II, III) used to mark a closed lane or route. A barrier is a continuous structural system, usually concrete or steel, that has been crash-tested to redirect a vehicle. Most plastic and water-filled units are channelizers, not barriers in that sense. Barricades guide; crash-tested barriers redirect.',
    },
    {
      q: 'How do I know what MASH level I need?',
      a: 'Start with the project spec or traffic control plan, which should name the level. For reference, MASH test levels 1, 2, and 3 use impact speeds of about 31, 44, and 62 mph, and the higher levels use heavy trucks. If the plan does not name a level, ask the engineer or the road agency.',
    },
    {
      q: 'Can crowd-control barriers stop a vehicle?',
      a: 'No. Crowd-control bike-rack barricades and interlocking steel barriers are designed for lateral pressure from people. They are not vehicle-rated and a passenger vehicle will go through them at highway speeds. For vehicle-blocking at events (anti-ram protection), use MASH-tested vehicle barriers — typically wedge / surface-mounted bollards or specialized event vehicle barriers.',
    },
    {
      q: 'Do roof-edge fall-protection barriers need to be permanent?',
      a: 'No. OSHA 1926.502(b) accepts free-standing counterweighted guardrail systems for temporary roof work, provided they meet the 200 lb top-rail load test, have midrail and toe-board where required, and are placed at the correct setback from the edge. They are removed when the work ends.',
    },
  ],
  relatedProducts: [
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Pedestrian & Crowd Control', path: '/crowd-control-barricades' },
    { label: 'Fall Protection', path: '/traffic-safety-supplies' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
  ],
  relatedArticles: [
    'traffic-barriers-types-comparison',
    'water-filled-barriers-buying-guide',
    'crowd-control-barriers-buying-guide',
  ],
}
