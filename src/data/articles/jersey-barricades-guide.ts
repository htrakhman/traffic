import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * PILLAR — Targets "jersey barricades" (50K/mo, CI=96).
 * Specific subtype pillar: plastic-Jersey-shape barricades for events,
 * parking lots, low-speed channelization.
 */
export const articleJerseyBarricadesGuide: Article = {
  slug: 'jersey-barricades-guide',
  title: 'Jersey Barricades: Plastic vs. Concrete, Sizes, and When to Use Them',
  excerpt:
    'A "Jersey barricade" is the J-shape barrier born on highways and now made in plastic for events and parking lots, concrete for highway work. Here is the working guide to choosing them.',
  metaDescription:
    'Jersey barricades explained: plastic vs concrete, MASH ratings, sizes (4 ft, 6 ft, 10 ft), event and contractor uses, and how to size a Jersey barricade run.',
  primaryKeyword: 'jersey barricades',
  secondaryKeywords: [
    'plastic jersey barriers',
    'jersey barrier',
    'concrete jersey barriers',
    'plastic barricades',
    'jersey wall',
    'k-rail',
    'water filled jersey barrier',
  ],
  targetVolume: 50000,
  datePublished: '2026-04-27',
  dateModified: '2026-12-27',
  readMinutes: 11,
  heroImage: '/photos/blog/jersey-barricades-guide.webp',
  heroAlt: 'Street lined on both sides with red, white and black jersey barricades',
  body: h(
    Fragment,
    null,

    h(
      'p',
      { className: 'lead' },
      'A "Jersey barricade" is the colloquial name for the J-shaped longitudinal barrier originally developed for highway medians in the 1950s and 1960s and now standardized across U.S. highways and event sites. The shape — a low concrete or plastic wall with a sloped-then-vertical profile — was engineered to redirect vehicles back into their lane on impact rather than launch them or stop them dead. Today the Jersey shape comes in two material families: precast concrete (the original highway-grade barrier, MASH TL-3 or TL-4) and plastic, usually water-fillable (event, parking-lot, and channelizing use). Most plastic units are channelizing devices, not crash-rated barriers.',
    ),

    h('h2', null, 'What is a Jersey barricade and where did it come from?'),
    h(
      'p',
      null,
      'The Jersey profile was developed iteratively through the 1950s and refined through full-scale crash testing in the 1960s. The geometry — 32 inches tall in the original profile, with a 13-inch vertical face at the bottom transitioning to a sloped face that rises to a vertical top section — was selected because it consistently redirected impacting vehicles back into the travel lane without rolling them over or vaulting them. The shape was adopted by state DOTs and eventually became the federal default for permanent and temporary concrete median barrier under the AASHTO Roadside Design Guide.',
    ),
    h(
      'p',
      null,
      'The plastic Jersey-shape barricade is a much later product, designed to deliver the same visual cue and footprint at a fraction of the weight. Early plastic Jerseys were channelizers only — they signaled where the lane was without containing impact. Most still are, filled or empty: they guide drivers and pedestrians but do not protect workers or stop vehicles. Only specific models have been crash-tested, and those count as a barrier only when installed exactly as tested. Plastic Jerseys are used widely for event perimeters, parking-lot lane control, and work-zone channelizing.',
    ),

    h('h2', null, 'What is the difference between plastic and concrete Jersey barricades?'),
    h(
      'p',
      null,
      'Material drives every other tradeoff. Concrete Jersey barriers are heavy (about 400 lb per foot, so 4,000 lb for a 10-foot segment and 8,000 lb for a 20-foot one), require a crane or boom truck to set, and have a redirective MASH rating at TL-3 or TL-4 (highway-speed and Interstate-speed impacts respectively). Plastic Jersey barricades are light (about 65–80 lb empty for a 6 ft, 32-inch unit), set by hand or with a small forklift, and in most cases have no crash rating. Water adds about 8.3 lb per gallon, so filled weight is the empty weight plus gallons times 8.3. The added weight helps the unit stay put; it does not make it a crash barrier. The summary below maps the working tradeoffs.',
    ),
    h(
      'div',
      { className: 'overflow-x-auto' },
      h(
        'table',
        null,
        h(
          'thead',
          null,
          h(
            'tr',
            null,
            h('th', null, 'Attribute'),
            h('th', null, 'Plastic Jersey (water-filled)'),
            h('th', null, 'Concrete Jersey'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', null, 'Weight per segment'), h('td', null, '65–80 lb empty (6 ft, 32 in); add gallons × 8.3 lb when filled'), h('td', null, 'About 4,000 lb (10 ft) to 8,000 lb (20 ft)')),
          h('tr', null, h('td', null, 'Typical lengths'), h('td', null, '4 ft, 6 ft, 8 ft'), h('td', null, '10 ft, 12 ft, 20 ft')),
          h('tr', null, h('td', null, 'Height'), h('td', null, '32–42 in'), h('td', null, '32 in (Jersey profile) / 42 in (F-shape / TL-4)')),
          h('tr', null, h('td', null, 'MASH rating'), h('td', null, 'None on most models; check the acceptance letter for the exact model'), h('td', null, 'Commonly tested to TL-3 (~62 mph) or TL-4 (truck impact); confirm the design')),
          h('tr', null, h('td', null, 'Install method'), h('td', null, 'Hand-set, fill on site'), h('td', null, 'Crane / boom truck')),
          h('tr', null, h('td', null, 'Typical use'), h('td', null, 'Events, parking lots, channelizing traffic and pedestrians'), h('td', null, 'Highway work zones, permanent median barrier')),
          h('tr', null, h('td', null, 'Deflection on impact'), h('td', null, 'Only known for crash-tested models'), h('td', null, 'See the test report for the system')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'The choice is not interchangeable. A plastic Jersey that only channelizes must not stand in for a crash-tested barrier, at any speed. A concrete Jersey for a parking-lot lane closure is wasted money — it costs more to mobilize than the plastic alternative is worth for the entire duration.',
    ),

    h('h2', null, 'When does a contractor or event planner actually use Jersey barricades?'),
    h(
      'p',
      null,
      'Five common use cases dominate Jersey barricade use. First, event perimeters — concerts, festivals, parades — where ',
      h('a', { href: '/water-filled-barriers' }, 'water-filled pedestrian barricades'),
      ' provide visible perimeter control without crashworthy containment. Second, parking-lot lane control — drive-thru lanes, vaccine clinics, voting precincts — where plastic Jerseys show drivers where to go. Third, short-duration low-speed work zones — utility patches, paving, water-line repairs — where plastic Jerseys mark the edge of the work. They do not protect the crew unless the exact model was crash-tested and is installed as tested. Fourth, full-time highway work zones — bridge replacements, lane reconstructions — where MASH TL-3 concrete Jerseys are the contract requirement. Fifth, security perimeters — event entrances, government buildings, anti-vehicle approaches — where concrete or specialized anti-ram Jerseys serve dual safety/security duty.',
    ),
    h(
      'p',
      null,
      'The first question is protection, not speed. If workers or an obstacle must be shielded from vehicles, the traffic control plan should call for positive protection, and only a crash-tested barrier will do. If the job is only to guide drivers or pedestrians, plastic Jerseys earn their place by speed of installation and removal.',
    ),

    h('h2', null, 'What MUTCD and MASH standards apply to Jersey barricades?'),
    h(
      'p',
      null,
      'Concrete Jersey barriers as longitudinal barrier are governed by AASHTO\'s Manual for Assessing Safety Hardware (MASH). The federal eligibility list for barriers is maintained by the ',
      h(
        'a',
        {
          href: 'https://highways.dot.gov/safety/other/roadside-departure/roadside-hardware',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        'FHWA Office of Safety roadside hardware program',
      ),
      ', which tracks the federal handoff from NCHRP 350 to MASH. TL-3 (~62 mph) is a common highway test level; TL-4 adds a heavy-truck impact and is required by some state DOTs on Interstate work.',
    ),
    h(
      'p',
      null,
      'Most plastic Jerseys, filled or empty, are longitudinal channelizing devices. MUTCD Section 6K.10 (11th edition) says these should not be used to shield obstacles or protect workers unless they have been tested and accepted as a barrier. A specific model may be used as a barrier only when it is installed exactly as tested (fill level, connection hardware, length, and anchorage) and only up to its tested level. Get the test level and acceptance letter for the exact model. Check the project plan for delineation and end treatment on any barrier run.',
    ),

    h('h2', null, 'How do I size a Jersey barricade run?'),
    h(
      'p',
      null,
      'Three numbers drive the run length. First, the activity-area length — how far the work or event area actually extends. Second, the upstream taper, set from the speed and the width of the offset. The MUTCD merging-taper formula is L = W × S at 45 mph or more and L = W × S² ÷ 60 at 40 mph or less. Third, the downstream end treatment, typically 50–100 feet for an attenuator on a work zone or a tapered termination on an event perimeter.',
    ),
    h(
      'div',
      { className: 'overflow-x-auto' },
      h(
        'table',
        null,
        h(
          'thead',
          null,
          h(
            'tr',
            null,
            h('th', null, 'Application'),
            h('th', null, 'Jersey Type'),
            h('th', null, 'Total Length Per Side'),
            h('th', null, 'Segment Count'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', null, '500 ft event perimeter'),
            h('td', null, 'Plastic, 6 ft'),
            h('td', null, '500 ft'),
            h('td', null, '~84'),
          ),
          h(
            'tr',
            null,
            h('td', null, '1,000 ft parking lot lane'),
            h('td', null, 'Plastic, 6 ft'),
            h('td', null, '1,000 ft'),
            h('td', null, '~167'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Highway 1,500 ft activity area at 65 mph'),
            h('td', null, 'Concrete, 10 ft'),
            h('td', null, '~2,200 ft (with taper + end treatment)'),
            h('td', null, '~220 per side'),
          ),
        ),
      ),
    ),

    h('h2', null, 'What should you specify when ordering Jersey barricades?'),
    h(
      'p',
      null,
      'Write down the Jersey type (plastic vs concrete), run length in linear feet, segment length preference, location speed (or "event, no traffic" if applicable), delivery address, and any state DOT plan or event-permit reference. Those details determine the material, MASH level, and end treatment you need. Ask the supplier for the lead time and trucking plan as well. Concrete segments are heavier and harder to schedule than plastic, so plan early on big runs.',
    ),

  ),

  faqs: [
    {
      q: 'Are Jersey barricades and Jersey barriers the same thing?',
      a: 'In casual use, yes — both refer to the J-shape longitudinal device that originated on highways. In formal engineering language, "Jersey barrier" usually refers to the concrete profile, while "Jersey barricade" or "plastic Jersey" refers to the water-fillable plastic version. The shape is the same; the material and crashworthiness rating differ.',
    },
    {
      q: 'Are plastic Jersey barricades crashworthy at highway speeds?',
      a: 'Most are not, at any speed. Most plastic Jerseys, filled or empty, are channelizing devices that guide drivers but do not stop vehicles. A few specific models have been crash-tested, and they work as a barrier only when installed exactly as tested and only up to the tested level. MASH levels 1, 2, and 3 use impact speeds of about 31, 44, and 62 mph. Ask for the test level and acceptance letter for the exact model.',
    },
    {
      q: 'Can I use Jersey barricades for an event without a road permit?',
      a: 'For events held entirely on private property — parking lots, festival grounds, stadium perimeters — no road permit is needed for the barricades themselves, though the event itself usually has a separate permit. For events that cross or use public roadway (parades, street festivals), the local public-works or DOT department issues a traffic control permit that specifies the device requirements.',
    },
    {
      q: 'What is the difference between a Jersey barrier and an F-shape barrier?',
      a: 'Both are 32-inch concrete longitudinal barriers, but the F-shape has a slightly different sloped profile that performs better in subsequent crash tests, particularly with smaller passenger vehicles. Most modern concrete barriers are F-shape under the FHWA acceptance program, even when called "Jersey" colloquially. The 42-inch tall single-slope and TL-4 versions are separate categories built for truck impacts.',
    },
    {
      q: 'How do you connect Jersey barricade segments?',
      a: 'Concrete Jersey segments connect with steel pin-and-loop or pin-and-eye assemblies cast into the segment ends. Plastic Jerseys use molded interlocking lugs or steel pin connectors. Continuous connection across the full run is required for the MASH rating to apply — disconnected segments behave like discrete barricades, not a barrier system.',
    },
    {
      q: 'Are anti-vehicle Jersey barriers for security different from work-zone Jerseys?',
      a: 'Yes. Anti-vehicle (anti-ram) Jersey or wedge-shape barriers used at security perimeters are separately rated under ASTM F2656 vehicle-impact standards (M30, M40, M50), not MASH. The rating describes the speed and weight of the vehicle a barrier stops at the perimeter line. A standard concrete Jersey can be M30-rated with proper anchoring, but most Jerseys sold are MASH-rated work-zone barriers, not security barriers — confirm the rating standard before specifying for a security application.',
    },
    {
      q: 'How long does it take to install 1,000 feet of plastic Jersey barricade?',
      a: 'It depends on the crew, the site and, for plastic, the water supply. Plastic units are placed by hand, and filling usually takes longest. To estimate it, multiply the number of units by the gallons in each and divide by your flow in gallons per minute. Concrete needs trucks and a crane or loader, so ask the contractor for a time.',
    },
    {
      q: 'Do Jersey barricades need reflective markings?',
      a: 'Next to a travel lane, plan on retroreflective markings that approaching drivers can see at night. Most concrete Jerseys arrive with factory-applied yellow reflective tape on the top corners or with delineator-post mounts at intervals. Plastic Jerseys often integrate reflective panels into the cap. Check the project spec for the sheeting type and placement.',
    },
  ],

  relatedProducts: [
    { label: 'Water-Filled Barrier (6 ft)', path: '/water-filled-barriers' },
    { label: 'Urbanite Water-Filled Pedestrian Barricade', path: '/water-filled-barriers' },
    { label: 'Type III Barricade', path: '/barricades' },
    { label: 'Pedestrian Barricade (Orange EG)', path: '/crowd-control-barricades' },
    { label: 'Barricades & Barriers', path: '/barricades' },
  ],

  relatedArticles: [
    'type-iii-barricade-vs-type-i-type-ii',
  ],
}
