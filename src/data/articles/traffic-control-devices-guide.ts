import { createElement as h, Fragment } from 'react'
import { Link } from 'react-router-dom'
import type { Article } from '../articles'

/**
 * PILLAR ARTICLE - Targets "traffic control devices" (5,000/mo, CI=68, score=74)
 * Secondary: "traffic control equipment", "work zone traffic control devices",
 *            "temporary traffic control devices", "traffic safety devices"
 */
export const articleTrafficControlDevicesGuide: Article = {
  slug: 'traffic-control-devices-guide',
  title: 'Traffic Control Devices: Types, Standards, and How to Order Them',
  excerpt:
    'A contractor-focused breakdown of traffic control device categories — cones, signs, barricades, arrow boards, and signals — with MUTCD standards, sizing rules, and ordering guidance.',
  metaDescription:
    'Traffic control devices explained: cones, barricades, signs, arrow boards, and signals. MUTCD rules, taper lengths, and spacing tables for road work.',
  primaryKeyword: 'traffic control devices',
  secondaryKeywords: [
    'traffic control equipment',
    'work zone traffic control devices',
    'temporary traffic control devices',
    'traffic safety devices',
    'MUTCD work zone devices',
  ],
  targetVolume: 5000,
  datePublished: '2026-04-22',
  dateModified: '2026-04-28',
  readMinutes: 11,
  heroImage: '/photos/blog/traffic-control-devices-guide.webp',
  heroAlt: 'Orange drums lined up in front of parked paving equipment',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Traffic control devices are the signs, channelizing devices, barriers, and signals used to warn drivers, redirect lanes, and protect crews in and around active work zones. Every device used on a public road must conform to the Manual on Uniform Traffic Control Devices (MUTCD). This guide breaks down the major device categories, when each is required, and how to size a compliant package for your job.',
    ),

    // Section 1: What + When
    h('h2', null, 'What are traffic control devices and when are they required?'),
    h(
      'p',
      null,
      'Any physical object, sign, signal, or marking placed on or adjacent to a roadway to convey a regulatory, warning, or guiding message to road users is a traffic control device under the MUTCD. They are required any time work, maintenance, or an emergency narrows or blocks a travel lane, reduces sight distance, or diverts pedestrians from the normal path — regardless of whether the road is a state highway or a private access drive with public traffic.',
    ),
    h(
      'p',
      null,
      'The legal basis is MUTCD Part 1A, which requires all traffic control devices on streets and highways open to public travel to meet federal standards. Failure to deploy MUTCD-compliant devices exposes contractors, municipalities, and project owners to liability when crashes occur.',
    ),

    // Section 2: Problem framing
    h('h2', null, 'What problem do traffic control devices actually solve?'),
    h(
      'p',
      null,
      'The core problem is transition time. A driver at 45 mph covers 66 feet per second. The devices you install must give them enough distance and time to see the hazard, process it, and change behavior before entering the work area. Advance warning signs give cognitive notice. Channelizing devices give physical guidance. Barriers give physical protection. Each layer compensates for the fact that the next one may fail.',
    ),
    h(
      'p',
      null,
      'Secondary problems include pedestrian diversion, worker exposure reduction, and night visibility. A device package that handles daytime clear-weather lane closure may fail catastrophically at night or in rain if retroreflectivity is insufficient or warning distance is too short for the posted speed.',
    ),

    // Section 3: Equipment categories with product links
    h('h2', null, 'What categories of traffic control devices do I need?'),
    h(
      'p',
      null,
      'MUTCD Part 6 covers work-zone devices, which fall into five working categories. Most jobs draw from at least three of them.',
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
            h('th', null, 'Category'),
            h('th', null, 'Common Devices'),
            h('th', null, 'MUTCD Reference'),
            h('th', null, 'Typical Use'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', null, 'Warning Signs'),
            h('td', null, 'Road Work Ahead, Flagger Ahead, Lane Closed'),
            h('td', null, 'Part 6'),
            h('td', null, 'Advance warning zone, 500–2,640 ft upstream'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Channelizing Devices'),
            h('td', null, 'Cones, drums, tubular markers, delineators'),
            h('td', null, 'Chapter 6K'),
            h('td', null, 'Taper, buffer, and activity zone delineation'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Barriers & Barricades'),
            h('td', null, 'Type I/II/III barricades, concrete or steel barrier, water-filled channelizers (guidance only unless crash tested)'),
            h('td', null, '6K.07 (barricades), 6K.10 (plastic channelizers)'),
            h('td', null, 'Road closures, pedestrian diversions, positive protection with a tested barrier'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Arrow Boards & PCMSs'),
            h('td', null, 'Trailer/truck-mounted arrow boards, portable message boards'),
            h('td', null, 'Part 6'),
            h('td', null, 'Multi-lane closures, advance notification, complex diversions'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Safety Lighting'),
            h('td', null, 'Type A/B/C flashing lights, steady-burn lights'),
            h('td', null, 'Part 6'),
            h('td', null, 'Night work, long-duration closures'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Cones and drums from the ',
      h(Link, { to: '/traffic-cones-for-sale' }, 'cones and drums category'),
      ' handle most taper and activity zone work. For closures and diversions, pair them with ',
      'barricades and barriers',
      '. Any job on a multi-lane road — or anywhere a driver needs advance notice beyond sign distance — needs an ',
      'arrow board',
      '.',
    ),

    // Section 4: MUTCD/OSHA standards
    h('h2', null, 'Which MUTCD and OSHA standards govern traffic control devices?'),
    h(
      'p',
      null,
      'Part 6 of the MUTCD covers temporary traffic control. In the 11th edition, Chapter 6K holds the rules for channelizing devices such as cones, drums, tubular markers, and barricades. OSHA construction rules on signs, signals, and barricades (29 CFR 1926.200) also point to the MUTCD, so check both when you plan a job on a public road.',
    ),
    h(
      'p',
      null,
      'The ',
      h(
        'a',
        { href: 'https://mutcd.fhwa.dot.gov/', target: '_blank', rel: 'noopener noreferrer' },
        'FHWA MUTCD portal',
      ),
      ' hosts the complete 11th Edition text. State DOTs may adopt supplements that add device-specific requirements, so always verify state adoption status before ordering equipment.',
    ),
    h(
      'p',
      null,
      'Night visibility is easy to miss. Cones used at night must be retroreflective or lighted. The MUTCD does not name an ASTM sheeting type for cones, but project specs often name one for cones, barricades, and signs. If your inventory is not labeled with sheeting grade, ask before you accept delivery.',
    ),
    h(
      'p',
      null,
      'Crashworthiness is the second common gap. Barriers and other hardware near traffic are tested under AASHTO MASH, or NCHRP Report 350 for older hardware. A test result applies to the exact model, installed as tested. Most plastic and water-filled units are channelizing devices, not barriers. The ',
      h(
        'a',
        { href: 'https://safety.fhwa.dot.gov/roadway_dept/countermeasures/reduce_crash_severity/', target: '_blank', rel: 'noopener noreferrer' },
        'FHWA Office of Safety roadside hardware program',
      ),
      ' maintains the current list of federally eligible devices for use on the National Highway System.',
    ),

    // Section 5: Sizing table
    h('h2', null, 'How do I size a traffic control device package for my job?'),
    h(
      'p',
      null,
      'Three inputs drive quantity: posted speed limit, number of lanes closed, and work duration. Use the table below to estimate your taper length and device spacing for one closed 12 ft lane.',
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
            h('th', null, 'Posted Speed'),
            h('th', null, 'Typical Advance Warning Distance'),
            h('th', null, 'Taper Length (1-lane closure)'),
            h('th', null, 'Max. Spacing in Taper'),
            h('th', null, 'Max. Spacing on Tangent'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', null, '25 mph'),
            h('td', null, '100–350 ft'),
            h('td', null, '125 ft'),
            h('td', null, '25 ft'),
            h('td', null, '50 ft'),
          ),
          h(
            'tr',
            null,
            h('td', null, '35 mph'),
            h('td', null, '350–500 ft'),
            h('td', null, '245 ft'),
            h('td', null, '35 ft'),
            h('td', null, '70 ft'),
          ),
          h(
            'tr',
            null,
            h('td', null, '45 mph'),
            h('td', null, '500–1,000 ft'),
            h('td', null, '540 ft'),
            h('td', null, '45 ft'),
            h('td', null, '90 ft'),
          ),
          h(
            'tr',
            null,
            h('td', null, '55 mph'),
            h('td', null, '1,000–1,500 ft'),
            h('td', null, '660 ft'),
            h('td', null, '55 ft'),
            h('td', null, '110 ft'),
          ),
          h(
            'tr',
            null,
            h('td', null, '65 mph'),
            h('td', null, '1,500–2,640 ft'),
            h('td', null, '780 ft'),
            h('td', null, '65 ft'),
            h('td', null, '130 ft'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Spacing follows MUTCD Section 6K.01 guidance: no more than the speed limit in feet in a taper, and twice that on a tangent. Taper lengths are L = WS²/60 at 40 mph or less and L = WS at 45 mph or more (W = lane width in feet, S = speed in mph). Advance warning distances vary by road type, so take the final numbers from the traffic control plan.',
    ),
    h(
      'p',
      null,
      'For longer jobs on high-speed roads, many crews switch from cones to drums because drums are larger and more stable. The plan may also call for a ',
      'portable message board',
      ' at the upstream approach. Check the plan for warning lights on multi-day closures with night work, and use Type III barricades where a road is closed.',
    ),
    h('h2', null, 'Do I need an arrow board for my work zone?'),
    h(
      'p',
      null,
      'Check the traffic control plan. Arrow boards are common on lane closures, especially on multi-lane and high-speed roads, because they tell drivers early which way to merge. State DOT standards spell out when one is needed and which type to use.',
    ),
    h(
      'p',
      null,
      'Trailer-mounted Type C arrow boards (at least 48" × 96" with 15 lamp panel) are the standard for highway work. Truck-mounted boards are acceptable where the host vehicle stays in position throughout the shift.',
    ),

    // Section 7: Related reading
    h('h2', null, 'What else should I read before planning my work zone?'),
    h(
      'p',
      null,
      'If your job uses flaggers or will run longer than one day, review the ',
      h(Link, { to: '/blog/uniform-traffic-control-devices-mutcd-guide' }, 'MUTCD field guide'),
      ' for device-by-device compliance details and retroreflectivity requirements.',
    ),
    h(
      'p',
      null,
      'If labor costs are driving the decision between flaggers and automation, the ',
      h(Link, { to: '/blog/automated-flagger-assistance-device-afad-guide' }, 'AFAD guide'),
      ' covers MUTCD Section 6E.04 requirements, STOP/SLOW vs. Red/Yellow Lens types, and when an AFAD pays off on a multi-week job.',
    ),

  ),
  faqs: [
    {
      q: 'What is a traffic control device?',
      a: 'A traffic control device is any sign, signal, marking, or physical barrier placed on or adjacent to a roadway to convey regulatory, warning, or guidance information to drivers and pedestrians. All devices used on public roads in the U.S. must conform to the MUTCD.',
    },
    {
      q: 'How many cones do I need for a lane closure?',
      a: 'At 45 mph with a 12-foot lane, the merging taper is 540 feet. Cones in the taper should be no more than 45 feet apart, which gives 13 cones for the taper alone. Add devices for the buffer and work area at up to 90 feet apart. At 25 mph the taper is 125 feet with up to 25-foot spacing, or 6 cones.',
    },
    {
      q: 'What is the difference between Type I, II, and III barricades?',
      a: 'Type I has one rail and suits low-speed roads. Type II has two rails. Type III has three rails and should be used to close a road. Type II or Type III is used on high-speed roads. The rules are in MUTCD Section 6K.07.',
    },
    {
      q: 'Do traffic control devices need to be retroreflective?',
      a: 'For night use, yes, or they must be lighted. Cones 28 to 36 inches tall need a 6-inch and a 4-inch white band. The MUTCD does not name an ASTM sheeting type for cones, so check the project spec for the grade.',
    },
    {
      q: 'When is an arrow board required?',
      a: 'The traffic control plan and your state DOT standard decide. Arrow boards are common on lane closures on multi-lane and high-speed roads.',
    },
    {
      q: 'What OSHA standard applies to traffic control devices?',
      a: 'OSHA 29 CFR 1926.200 covers signs, signals, and barricades on construction sites, and it points to the MUTCD for traffic control. OSHA 1926.201 covers flaggers. Check the current text for how each applies to your site.',
    },
    {
      q: 'What does MASH-compliant mean for a barricade?',
      a: 'MASH (Manual for Assessing Safety Hardware) is the current AASHTO crash-testing standard, replacing NCHRP 350. A MASH result applies to one exact model, installed as tested, up to its tested level. Ask for the test level and acceptance letter, and check the project spec for whether NCHRP 350 hardware is still accepted.',
    },
  ],
  relatedProducts: [
    { label: 'Traffic Cones & Drums', path: '/traffic-cones-for-sale' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
    { label: 'Message Boards', path: '/work-zone-signs' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'uniform-traffic-control-devices-mutcd-guide',
  ],
}
