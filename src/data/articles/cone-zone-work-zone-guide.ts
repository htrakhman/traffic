import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * PILLAR — Targets "cone zone" (50K/mo, CI=1, score=50000).
 * Highest opportunity score in the entire keyword set.
 * Solution-hub pattern with 8 sections.
 */
export const articleConeZoneWorkZoneGuide: Article = {
  slug: 'cone-zone-work-zone-guide',
  title: 'Cone Zone: How Contractors Build a Compliant Work Zone',
  excerpt:
    'A "cone zone" is the everyday name for a temporary traffic control work zone — the cones, drums, signs, and arrow boards that protect a crew on the road. Here is how to build one that actually passes inspection.',
  metaDescription:
    'Cone zone explained: MUTCD Part 6 device order, cone counts and spacing by speed, equipment list, contractor sizing rules, and the standards that govern every work zone.',
  primaryKeyword: 'cone zone',
  secondaryKeywords: [
    'work zone setup',
    'temporary traffic control zone',
    'cone zone meaning',
    'work zone cones',
    'construction cone zone',
    'MUTCD work zone',
    'cone zone safety',
  ],
  targetVolume: 50000,
  datePublished: '2026-04-27',
  dateModified: '2026-04-28',
  readMinutes: 11,
  heroImage: '/photos/blog/cone-zone-work-zone-guide.webp',
  heroAlt: 'Red and white cone beside a road crew breaking pavement',
  body: h(
    Fragment,
    null,

    h(
      'p',
      { className: 'lead' },
      'A "cone zone" is the everyday name for a temporary traffic control work zone — the regulated stretch of road where contractors set up cones, drums, signs, arrow boards, and barricades to redirect traffic around active work. The term shows up on highway message boards ("ENTERING CONE ZONE 1 MILE") and in DOT public-awareness campaigns, but the engineering behind it is governed by MUTCD Part 6 (Temporary Traffic Control). A compliant cone zone has four functional areas — advance warning, transition, activity, and termination — each one carrying specific devices in specific quantities at specific spacings.',
    ),

    h('h2', null, 'What does "cone zone" actually mean?'),
    h(
      'p',
      null,
      'The phrase originated in state DOT public-awareness campaigns starting in the late 1990s — several state DOTs used "cone zone" to teach drivers that orange cones equal slow down and pay attention. It has since become a workplace shorthand for any temporary traffic control area, especially one with extensive cone or drum channelization. From the contractor side, "cone zone" usually refers specifically to the channelizing portion of the work zone — the cones running along the taper and through the activity area — even though the regulated zone is broader and includes the upstream warning signs and the downstream termination taper.',
    ),
    h(
      'p',
      null,
      'The legal standard is MUTCD Part 6. Whatever you call it on radio, the cone zone has to conform to the federal manual to be enforceable, defensible, and inspection-ready. Plain cones in a road do not constitute a compliant work zone unless they sit inside a four-area structure with conforming devices.',
    ),

    h('h2', null, 'Why does a properly built cone zone matter?'),
    h(
      'p',
      null,
      'Federal Highway Administration data has consistently shown several hundred work-zone fatalities per year in the United States, with the majority involving motorists rather than workers — runoff crashes, rear-end collisions, and rollovers triggered by drivers who did not perceive the work zone soon enough or could not navigate it safely. Most of those crashes share root causes: insufficient advance warning distance, abrupt taper without proper channelization, missing or non-retroreflective devices at night. A correctly built cone zone is not paperwork — it is the difference between an uneventful shift and a fatality investigation.',
    ),
    h(
      'p',
      null,
      'The contractor question is therefore not "do I need a cone zone" but "what specific devices, in what quantities, at what spacings, does the plan call for on this job." That answer comes from a temporary traffic control plan that maps to the MUTCD typical applications — TA-10 (lane closure on a two-lane road), TA-15 (lane closure on a multi-lane road), TA-21 (lane shift on a divided highway), and so on.',
    ),

    h('h2', null, 'What equipment goes in a cone zone?'),
    h(
      'p',
      null,
      'A typical contractor cone zone uses six to eight device classes. The exact mix depends on the typical application from the contract plans, but the working list rarely strays far from this:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Channelizing devices'),
        ' — ',
        h('a', { href: '/traffic-cones-for-sale' }, '28-inch traffic cones'),
        ' as the general-purpose size, ',
        '36-inch traffic cones',
        ' where the crew or the project spec wants more visibility, and ',
        'channelizing drums',
        ' for multi-day deployments.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Advance warning signs'),
        ' — ',
        'ROAD WORK AHEAD (W20-1)',
        ', ',
        'FLAGGER (W20-7)',
        ', LANE CLOSED, ',
        'ONE LANE ROAD AHEAD (W20-4)',
        ', mounted on a ',
        'telescoping sign stand',
        '.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Arrow board'),
        ' — a ',
        'trailer-mounted Type C arrow board',
        ' for lane closures on faster multi-lane roads, where the plan calls for one.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Type III barricades'),
        ' — used when the closure is full or pedestrian-rated, like a complete road closure or a sidewalk shutdown.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Warning lights'),
        ' — ',
        'Type B flashing warning lights',
        ' on signs and barricades for nighttime work, where the plan calls for them.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Hi-visibility apparel'),
        ' — ANSI Class 2 or Class 3 garments for every worker on foot inside the zone.',
      ),
    ),
    h(
      'p',
      null,
      'On highway-class work, the device list expands to include shadow vehicles with truck-mounted attenuators (TMAs), portable changeable message signs (PCMS), and sometimes crash-tested longitudinal barriers when positive protection is required.',
    ),

    h('h2', null, 'What MUTCD and OSHA standards govern the cone zone?'),
    h(
      'p',
      null,
      'MUTCD Part 6 is the master standard. It describes the four work-zone areas (advance warning, transition, activity, termination), the device classes, the operation classes (mobile, short-duration, short-term, intermediate-term, long-term), and the typical applications that contractors map their plans to. In the 11th edition, channelizing devices are in Chapter 6K, with cones in Section 6K.03. The federal text, Edition status, and adopted state supplements are published online by the FHWA Office of Operations through the ',
      h(
        'a',
        {
          href: 'https://mutcd.fhwa.dot.gov/',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        'MUTCD Knowledge Center',
      ),
      '.',
    ),
    h(
      'p',
      null,
      'OSHA also applies to construction work zones. 29 CFR 1926.200 covers signs, signals, and tags, and 1926.201 covers signaling and flaggers. Crashworthy hardware (TMAs, longitudinal barriers, breakaway sign supports) is governed by AASHTO\'s Manual for Assessing Safety Hardware (MASH); the federal eligibility list is maintained through the FHWA roadside hardware acceptance process.',
    ),

    h('h2', null, 'How do I size a cone zone?'),
    h(
      'p',
      null,
      'Three numbers drive the layout: the advance warning distance, the taper length, and the cone spacing in the taper. All three scale with the operating speed of the road. The contractor pulls the typical application from the contract plans, then sizes from the MUTCD Part 6 tables. The taper lengths below use the MUTCD merging-taper formula for a 12-foot lane, and the spacing is the MUTCD maximum guidance. Advance warning distances are planning examples; check the plan and the state supplement.',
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
            h('th', null, 'Advance Warning Distance (ft)'),
            h('th', null, 'Taper Length (ft, 12-ft lane)'),
            h('th', null, 'Max Cone Spacing in Taper (ft)'),
            h('th', null, 'Cones in Taper'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', null, '25 mph'),
            h('td', null, '100'),
            h('td', null, '125'),
            h('td', null, '25'),
            h('td', null, '6'),
          ),
          h(
            'tr',
            null,
            h('td', null, '35 mph'),
            h('td', null, '250'),
            h('td', null, '245'),
            h('td', null, '35'),
            h('td', null, '8'),
          ),
          h(
            'tr',
            null,
            h('td', null, '45 mph'),
            h('td', null, '500'),
            h('td', null, '540'),
            h('td', null, '45'),
            h('td', null, '13'),
          ),
          h(
            'tr',
            null,
            h('td', null, '55 mph'),
            h('td', null, '500'),
            h('td', null, '660'),
            h('td', null, '55'),
            h('td', null, '13'),
          ),
          h(
            'tr',
            null,
            h('td', null, '65 mph'),
            h('td', null, '1,000'),
            h('td', null, '780'),
            h('td', null, '65'),
            h('td', null, '13'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Total cone count for a job is the taper count plus the activity-area count plus the termination taper. MUTCD guidance (Section 6K.01) is spacing in feet of no more than twice the speed limit in mph along the activity area, so 130 feet on a 65 mph road. A 1,000-foot activity area at 45 mph adds about 12 cones at 90-foot spacing. With 13 in the taper and about 6 in the termination taper, that is roughly 31 cones for the full setup before spares, and more if the plan calls for tighter spacing. Round up. Bring extras — cones get hit, kicked, and run over.',
    ),

    h('h2', null, 'What are the most common cone zone mistakes?'),
    h(
      'p',
      null,
      'Five mistakes are common. First, cones too short for the speed, such as 18-inch cones on a 45 mph road, when MUTCD Section 6K.03 calls for at least 28 inches. Second, cones without reflective bands or lights at night. Third, a taper that is too short because it was improvised instead of calculated. Fourth, an advance warning sign placed too close, at the start of the taper instead of at the distance shown in the plan. Fifth, no termination taper to return traffic to the normal lanes.',
    ),
    h(
      'p',
      null,
      'The other failure mode is mid-shift erosion. The setup at 7 AM looks compliant; by 3 PM cones have been dragged, knocked over, or kicked into the active lane. A documented mid-shift inspection — many crews check every two hours, more often in heavy traffic — catches and corrects the drift.',
    ),

    h('h2', null, 'What should you know before ordering cone zone equipment?'),
    h(
      'p',
      null,
      'Gather six details first: the operation class (mobile, short-duration, short-term, intermediate-term, long-term), road speed, lane configuration, expected duration, delivery address, and any state DOT plan number or typical-application reference. With those in hand, you can match cones, drums, signs, arrow boards, and any required barriers to the plan. Ask the supplier for MASH eligibility documentation on state-funded work, and for the lead time on each item, especially barriers and multi-trailer packages.',
    ),

  ),

  faqs: [
    {
      q: 'Is "cone zone" an official MUTCD term?',
      a: 'No. The federal manual uses "temporary traffic control zone" and divides it into advance warning, transition, activity, and termination areas. "Cone zone" is the public-awareness shorthand used on message boards and in DOT campaigns, and it has been picked up by contractors and crews as workplace shorthand. The compliance bar is set by MUTCD Part 6 regardless of what you call it.',
    },
    {
      q: 'How many cones does a typical cone zone need?',
      a: 'For a single-lane closure on a 45 mph road, plan on roughly 31 cones as a starting count: 13 in the taper at 45-foot spacing, about 12 along a 1,000-foot work area at 90-foot spacing, and about 6 in the downstream termination taper. Those spacings are the MUTCD maximums, so a plan with tighter spacing needs more. Bring extras.',
    },
    {
      q: 'What size cones are required in a cone zone?',
      a: 'MUTCD Section 6K.03 (11th edition) sets the minimum. By day on low-speed roads, at least 18 inches. On freeways and other high-speed roads, for all night use, or where more conspicuous guidance is needed, at least 28 inches. Night cones must be retroreflective or lighted. The MUTCD does not require 36-inch cones at any speed, but some project specs do.',
    },
    {
      q: 'Do I need an arrow board in a cone zone?',
      a: 'Arrow boards are common on lane closures on multi-lane roads, especially at higher speeds. Whether one is required depends on the plan and the state DOT specification. The contract drawings will specify.',
    },
    {
      q: 'How do flaggers fit into a cone zone?',
      a: 'A flagger station is covered by MUTCD Part 6. It has a trained flagger with a STOP/SLOW paddle, high-visibility clothing, and an advance flagger warning sign. Flaggers control single-lane two-way operations on roads where signals or AFADs are not used. Multiple flaggers stationed at both ends are coordinated by radio.',
    },
    {
      q: 'What is the difference between a cone zone and a barrier-protected work zone?',
      a: 'Cones channelize and warn — they redirect traffic but do not contain it. Crash-tested barriers, such as concrete or steel systems, are built to redirect an errant vehicle. Most plastic and water-filled units are channelizing devices like cones and do not protect workers. Where the plan calls for positive protection, use a barrier tested for that job. The state plan will use the words "channelization" or "positive protection" to specify which.',
    },
    {
      q: 'How often does the cone zone need to be re-inspected during a shift?',
      a: 'Best practice is a documented inspection at the start of each shift, every 2 hours during the shift, and at any change in conditions (weather, lane configuration, crew rotation). A one-line entry per inspection in a daily log is enough — cone count, sign condition, lighting state, any near-miss. The log is what protects the contractor in any post-incident review.',
    },
    {
      q: 'Are "cone zone" violations citable to drivers?',
      a: 'Yes. Most states have enhanced fines for moving violations within an active work zone — speeding, distracted driving, improper lane use. The W21-1 WORKERS PRESENT sign or "FINES DOUBLED IN WORK ZONES" plaque is the regulatory notice. The cone zone itself must be properly signed and the workers actually present for the enhancement to apply.',
    },
  ],

  relatedProducts: [
    { label: '28-Inch Traffic Cone', path: '/traffic-cones-for-sale' },
    { label: '36-Inch Traffic Cone', path: '/traffic-cones-for-sale' },
    { label: 'Channelizing Drum', path: '/channelizing-drums' },
    { label: 'Roll-Up "Road Work Ahead" Sign', path: '/work-zone-signs' },
    { label: 'Trailer-Mounted Arrow Board (15-Lamp)', path: '/arrow-boards' },
    { label: 'Cones & Drums', path: '/traffic-cones-for-sale' },
  ],

  relatedArticles: [
    'how-many-cones-for-lane-closure',
    'uniform-traffic-control-devices-mutcd-guide',
  ],
}
