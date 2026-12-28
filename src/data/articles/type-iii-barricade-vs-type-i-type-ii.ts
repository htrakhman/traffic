import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "Type III barricade" (~880/mo).
 * Secondary: "Type I vs Type II vs Type III barricade", "barricade types MUTCD",
 *             "construction barricade types", "when to use Type III barricade".
 * AEO wedge: first 100 words give the rails / use case differentiator AI engines quote.
 */
export const articleTypeIiiBarricadeVsTypeITypeIi: Article = {
  slug: 'type-iii-barricade-vs-type-i-type-ii',
  title: 'Type I vs Type II vs Type III Barricades: Which One Do You Need? (Contractor\'s Quick Guide)',
  excerpt:
    'Type I and II are channelizers (1 or 2 rails). Type III is the road-closure barricade, with three longer rails, and the MUTCD says it should be used to close a road. Here is when you actually need each.',
  metaDescription:
    'Type I, II, and III barricades explained — rails, heights, MUTCD use cases, and when contractors actually need each one. With a decision tree.',
  primaryKeyword: 'Type III barricade',
  secondaryKeywords: [
    'Type I vs Type II vs Type III barricade',
    'barricade types MUTCD',
    'construction barricade types',
    'work zone barricades',
    'when to use Type III barricade',
  ],
  targetVolume: 880,
  datePublished: '2026-04-27',
  dateModified: '2026-04-28',
  readMinutes: 9,
  heroImage: '/photos/blog/type-iii-barricade-vs-type-i-type-ii.webp',
  heroAlt: 'Type III barricade with three striped rails and a road closed sign',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Short answer: ',
      h('strong', null, 'Type I and Type II barricades are temporary channelizers'),
      '. Type I is one rail, Type II is two rails. Type I suits low-speed work and pedestrian routing, and Type II can also go on high-speed roads. ',
      h('strong', null, 'Type III is the heavy-duty road-closure barricade'),
      '. It has three reflective rails, each at least 48 inches long, and the MUTCD says it should be used to close a road. If you are closing a road, use Type III. For a daytime sidewalk repair, Type I or II is fine.',
    ),

    h('h2', null, 'The 30-second cheat sheet'),
    h(
      'p',
      null,
      'Before the deep-dive, here is the comparison contractors actually use on a job site.',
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
            h('th', { className: 'text-left p-2 border-b' }, ''),
            h('th', { className: 'text-left p-2 border-b' }, 'Type I'),
            h('th', { className: 'text-left p-2 border-b' }, 'Type II'),
            h('th', { className: 'text-left p-2 border-b' }, 'Type III'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2 font-semibold' }, 'Rails'), h('td', { className: 'p-2' }, '1'), h('td', { className: 'p-2' }, '2'), h('td', { className: 'p-2' }, '3')),
          h('tr', null, h('td', { className: 'p-2 font-semibold' }, 'Usual min height'), h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, '60 in')),
          h('tr', null, h('td', { className: 'p-2 font-semibold' }, 'Rail size'), h('td', { className: 'p-2' }, '8–12 in wide, 24 in or longer'), h('td', { className: 'p-2' }, '8–12 in wide, 24 in or longer'), h('td', { className: 'p-2' }, '8–12 in wide, 48 in or longer')),
          h('tr', null, h('td', { className: 'p-2 font-semibold' }, 'Use case'), h('td', { className: 'p-2' }, 'Pedestrian routing, low-speed work'), h('td', { className: 'p-2' }, 'Shoulder work, lane shifts, high-speed roads'), h('td', { className: 'p-2' }, 'Road closures, detours, high-speed roads')),
        ),
      ),
    ),
    h('p', null, 'All three types are covered in MUTCD Section 6K.07 (11th edition).'),

    h('h2', null, 'Type I — the lightest barricade'),
    h(
      'p',
      null,
      'A Type I barricade has a single reflective rail, 8 to 12 inches wide and at least 24 inches long, mounted on a lightweight frame usually about 36 inches tall. Most are plastic, some are metal. Their purpose is to outline a hazard, not to stop a vehicle.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Use Type I for:'),
      ' pedestrian path channelizing, short-duration utility holes set off the travel lane, parking-lot work, and event routing. They are the easiest option to deploy quickly.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Do not use Type I for:'),
      ' work on a high-speed road, where the MUTCD calls for Type II or III, or for closing a road, where it points to Type III. A single rail gives drivers less to see at speed. Check the permit rules before you propose Type I on anything but a low-speed local street.',
    ),

    h('h2', null, 'Type II — when one rail is not enough'),
    h(
      'p',
      null,
      'A Type II barricade has two horizontal rails (top and bottom) on the same frame footprint as a Type I. The added rail is the visibility upgrade — drivers and pedestrians approaching from a steeper angle see the closure earlier.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Use Type II for:'),
      ' shoulder work, lane shifts, pedestrian channelizing around larger excavations, and any closure where Type I "feels too flimsy" but you are not closing the road. The MUTCD accepts Type II on high-speed roads. It is a common default for utility-cut and pothole repair work.',
    ),
    h(
      'p',
      null,
      'Whichever type you use, put the proper advance warning signs ahead of the closure and check the project spec for the barricade type it wants.',
    ),

    h('h2', null, 'Type III — the road-closure standard'),
    h(
      'p',
      null,
      'Type III is the barricade you see at most "ROAD CLOSED" or "DETOUR" signs. It has three reflective rails, each at least 48 inches long, on a heavy frame that usually stands 60 inches or taller, almost always weighted with sandbags or water-filled bases.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Use Type III barricades for:'),
    ),
    h(
      'ul',
      null,
      h('li', null, 'Full road closures — the barricade is the closure, with a "ROAD CLOSED" sign mounted to it'),
      h('li', null, 'Detour routes, with mounted detour and arrow signs'),
      h('li', null, 'Long-term work zones, if the project spec asks for them'),
      h('li', null, 'Night work on high-speed roads where the plan asks for the larger device (the MUTCD accepts Type II or III)'),
      h('li', null, 'Any spot in the plan where the barricade itself is the closure marker'),
    ),
    h(
      'p',
      null,
      'Reflective sheeting is what makes a Type III visible at night. Many project specs name high-intensity prismatic (Type IV) or better, and some plans add warning lights. Check both before a night job, and look at the setup in headlights before you leave.',
    ),

    h('h2', null, 'How to pick — the on-site decision tree'),
    h(
      'p',
      null,
      'When you are in the truck on the way to a job and you are not sure which barricade type to load, run through this:',
    ),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'Are you closing a road?'), ' → Type III.'),
      h('li', null, h('strong', null, 'Is the work zone live overnight?'), ' → Make sure the rails are clean and retroreflective, and check the plan for lights and for the type it wants.'),
      h('li', null, h('strong', null, 'Is it a high-speed road?'), ' → Type II or III. Type III if the barricade is the closure marker.'),
      h('li', null, h('strong', null, ' → Type I or Type II is fine.'), ' → Type I or Type II is fine.'),
      h('li', null, h('strong', null, 'Confused?'), ' Default to Type II for channelizing and Type III for closing a road, then confirm with the permit office.'),
    ),

    h('h2', null, 'What state and local rules can add to the MUTCD'),
    h(
      'p',
      null,
      'States and municipalities can add requirements on top of the federal MUTCD. Check these before you submit a plan:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Overnight road work.'), ' A municipality can require Type III regardless of speed limit. Always check the permit before you load up.'),
      h('li', null, h('strong', null, 'Pedestrian routing'), ' has to work for people who use a cane, which means a detectable bottom edge. A standard Type I rail is often too high for that, so check the plan for the pedestrian device it calls for.'),
      h('li', null, h('strong', null, 'State DOT standard specifications'), ' can set reflective sheeting and ballast requirements above the MUTCD minimums on state-maintained roads. Verify against the latest edition before submitting your TCP.'),
    ),

    h('h2', null, 'Common mistakes contractors make'),
    h(
      'p',
      null,
      'In rough order of "how often inspectors flag this":',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Using Type I to mark a road closure.'), ' A single rail and no visible "ROAD CLOSED" sign does not read as a closure. The MUTCD points to Type III here.'),
      h('li', null, h('strong', null, 'Skipping ballast on Type III.'), ' Wind and passing trucks can take an unweighted Type III down. Two 25-lb sandbags per leg is a common starting point; use more on high-speed roads, or use water-filled bases.'),
      h('li', null, h('strong', null, 'Reflective sheeting facing the wrong way.'), ' Sheeting must face oncoming traffic. If the barricade sits between two flow directions (a closure island), both sides need sheeting.'),
      h('li', null, h('strong', null, 'Damaged barricades back in rotation.'), ' A bent rail does not face drivers squarely, even when the sheeting itself looks intact. Replace it.'),
      h('li', null, h('strong', null, 'No advance warning signs.'), ' A Type III without a W20-1 ("ROAD WORK AHEAD") and the proper sign series in front of it is functionally invisible. Inspectors will treat it as missing.'),
    ),

    h('h2', null, 'How many should you stock?'),
    h(
      'p',
      null,
      h('strong', null, 'Type I and Type II:'),
      ' every road-work crew should keep a working set on the truck. Storage is easy — they fold or stack. A typical small contractor wants 6–12 of each on hand.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Type III:'),
      ' a different inventory question. A real road closure typically needs four (two for the closure, two for the start of the detour) plus spares. Most contractors who do at least one closure a month buy a working set of 6–8 Type IIIs, ballast, and replacement rails as an inventory line.',
    ),
  ),
  faqs: [
    {
      q: 'What is the difference between Type I, Type II, and Type III barricades?',
      a: 'Number of rails (1 / 2 / 3), rail length (at least 24 in for Type I and II, at least 48 in for Type III), and use case. Type I suits pedestrian routing and low-speed work. Type II adds a second rail and can go on high-speed roads. Type III is the three-rail, heavy-duty barricade the MUTCD says should be used to close a road.',
    },
    {
      q: 'Can I use a Type II barricade to close a road?',
      a: 'Use Type III. The MUTCD says Type III should be used to close a road. Type II works for shoulder work and channelizing inside a work zone, not as the closure marker itself.',
    },
    {
      q: 'Do I need a Type III barricade for nighttime utility work?',
      a: 'Only if you are closing the road or the project spec asks for it. On high-speed roads the MUTCD accepts Type II or III, day or night. For low-speed, parking-lot, or sidewalk work, Type I or Type II is usually fine if the rails are retroreflective.',
    },
    {
      q: 'How many Type III barricades does a road closure need?',
      a: 'Typically four: two for the closure and two for the start of the detour, plus spares and ballast (sandbags or water-filled bases). Contractors who run at least one closure a month usually stock 6–8. When you order, specify the unit count, the sheeting grade, and whether you want sandbags or weighted bases.',
    },
    {
      q: 'What weight ballast should a Type III barricade have?',
      a: 'The usual practice is two 25-lb sandbags on each leg, with more on high-speed roads, or water-filled bases. Check the manufacturer\'s instructions and the project spec. Without ballast, wind can blow the barricade over.',
    },
    {
      q: 'Are plastic Type III barricades MUTCD-compliant?',
      a: 'They can be, if the rail sizes, stripes, and retroreflective sheeting match the MUTCD. Many project specs also ask for crash-test documentation (NCHRP 350 or MASH) and a named sheeting type. Ask the supplier for the paperwork before you buy.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'how-many-cones-for-lane-closure',
    'uniform-traffic-control-devices-mutcd-guide',
  ],
}
