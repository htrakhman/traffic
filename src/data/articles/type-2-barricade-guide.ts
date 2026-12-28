import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "type 2 barricade" (~500/mo, High comp, $18.25 bid).
 * Definitional / decision-tree structure: when do you escalate from Type 1
 * to Type 2, and when do you keep going to Type 3.
 */
export const articleType2BarricadeGuide: Article = {
  slug: 'type-2-barricade-guide',
  title: 'What Is a Type 2 Barricade? MUTCD Spec, When to Use It, and What to Buy',
  excerpt:
    'A Type 2 barricade is the two-rail version of the MUTCD barricade family — used when speeds, duration, or visibility needs exceed what a Type 1 can handle, but the job is not a full road closure.',
  metaDescription:
    'Type 2 barricades explained — MUTCD Section 6K.07 spec, when to step up from Type 1, when to step up to Type 3, and the right model for contractor work.',
  primaryKeyword: 'type 2 barricade',
  secondaryKeywords: [
    'type ii barricade',
    'mutcd type 2 barricade',
    'two rail barricade',
    'type 1 vs type 2 barricade',
    'type 2 vs type 3 barricade',
    'medium duration barricade',
  ],
  targetVolume: 500,
  datePublished: '2026-05-18',
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/type-2-barricade-guide.webp',
  heroAlt: 'Folding barricades with lights, road closed and detour signs',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A Type 2 barricade (sometimes written Type II) is the middle tier of the three MUTCD barricade types — two horizontal rails, each 8 to 12 inches wide and at least 24 inches long, mounted on an A-frame or single-post base. ',
      h('strong', null, "It is the right call when a Type 1 doesn't give enough visibility — higher posted speeds, overnight work, or longer durations — but the job still isn't a road closure."),
      ' This guide walks the spec, the upgrade-from-Type-1 decision, the upgrade-to-Type-3 ceiling, and what to actually buy.',
    ),

    h('h2', null, 'The MUTCD definition'),
    h(
      'p',
      null,
      'MUTCD Section 6K.07 (11th edition) sorts barricades by rail count:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Type 1 '), '— one rail, 8" to 12" wide, at least 24" long. Short-duration daytime channelizing on low-speed streets.'),
      h('li', null, h('strong', null, 'Type 2 '), '— two rails, same per-rail dimensions. Medium-duration or higher-speed channelizing, with or without supplemental lights.'),
      h('li', null, h('strong', null, 'Type 3 '), '— three rails, 8" to 12" tall, 48" to 96" wide, on dual supports. Road closures and detours.'),
    ),
    h(
      'p',
      null,
      'All three carry the same 6" orange and white retroreflective stripes at 45 degrees (4" is allowed when the rail is under 36" long). The sheeting type comes from the project spec. What changes is how much rail surface is presented to oncoming traffic — and how stable the base is under wind and minor impacts.',
    ),

    h('h2', null, 'When to escalate from Type 1 to Type 2'),
    h(
      'p',
      null,
      'Step up to Type 2 when any one of these is true on the work zone:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'The road is high-speed. The MUTCD points to Type 2 or Type 3 there, not Type 1.'),
      h('li', null, "It's an overnight job, or the barricade will sit through dawn or dusk transitions — the second reflective rail materially improves headlight pickup."),
      h('li', null, 'Duration crosses a single work shift in one location — wind, weather, and incidental traffic accumulate.'),
      h('li', null, "There's a pedestrian channel adjacent to the channelizing line — two rails read more clearly as a wall to pedestrians than one."),
      h('li', null, 'You need higher conspicuity in fog, rain, or low sun without going all the way to Type 3.'),
    ),

    h('h2', null, 'When to escalate from Type 2 to Type 3'),
    h(
      'p',
      null,
      "Type 2 has a real ceiling. Keep going to Type 3 if any of these apply:",
    ),
    h(
      'ul',
      null,
      h('li', null, 'The project spec or traffic control plan calls for Type 3.'),
      h('li', null, 'You are closing a road. The MUTCD says Type 3 should be used, with an R11-2 ROAD CLOSED sign.'),
      h('li', null, 'You are setting a detour — Type 3 supports the directional sign panel; Type 2 does not.'),
      h('li', null, 'You need a barricade that holds position against significant wind or incidental nudges — Type 3 has a much wider base footprint and dual support legs.'),
    ),
    h(
      'p',
      null,
      'For the full comparison, see ',
      h('a', { href: '/blog/type-iii-barricade-vs-type-i-type-ii' }, 'Type III barricade vs. Type I/II'),
      ' — it compares all three types.',
    ),

    h('h2', null, 'Type 1 vs Type 2 vs Type 3 — quick reference'),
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
            h('th', { className: 'text-left p-2' }, 'Property'),
            h('th', { className: 'text-left p-2' }, 'Type 1'),
            h('th', { className: 'text-left p-2' }, 'Type 2'),
            h('th', { className: 'text-left p-2' }, 'Type 3'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Rails'),
            h('td', { className: 'p-2' }, '1'),
            h('td', { className: 'p-2' }, '2'),
            h('td', { className: 'p-2' }, '3'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Road speed'),
            h('td', { className: 'p-2' }, 'Low-speed roads'),
            h('td', { className: 'p-2' }, 'Low- or high-speed roads'),
            h('td', { className: 'p-2' }, 'Low- or high-speed roads'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Duration'),
            h('td', { className: 'p-2' }, 'Short / one shift'),
            h('td', { className: 'p-2' }, 'Medium / multi-shift'),
            h('td', { className: 'p-2' }, 'Long / project-length'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Used to close a road'),
            h('td', { className: 'p-2' }, 'No'),
            h('td', { className: 'p-2' }, 'No'),
            h('td', { className: 'p-2' }, 'Yes'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Detour sign panel'),
            h('td', { className: 'p-2' }, 'No'),
            h('td', { className: 'p-2' }, 'No'),
            h('td', { className: 'p-2' }, 'Yes'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Typical width'),
            h('td', { className: 'p-2' }, '24"–48"'),
            h('td', { className: 'p-2' }, '24"–48"'),
            h('td', { className: 'p-2' }, '48"–96"'),
          ),
        ),
      ),
    ),

    h('h2', null, 'What to buy: the practical shortlist'),
    h(
      'p',
      null,
      'For contractor purchase, three Type 2 patterns cover almost every job:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Plastic A-frame Type 2 '), '— light, stackable, fast to deploy. Best for utility crews and short-duration jobs where one person sets and pulls the barricade. Many weigh about 12 to 16 lb before ballast.'),
      h('li', null, h('strong', null, 'Steel A-frame Type 2 '), "— heavier (about 15–19 lbs), more durable, doesn't blow over as easily. Best when the same barricade sits on the same job for multiple shifts or stages."),
      h('li', null, h('strong', null, 'Folding Type 2 '), '— compact storage, fast deployment by one worker. Best for contractors who haul a lot of gear in a single pickup and need to fit barricades, cones, and signs in the same bed.'),
    ),
    h(
      'p',
      null,
      'For specs on each pattern, see the ',
      h('a', { href: '/barricades' }, 'barricades category page'),
      '.',
    ),

    h('h2', null, 'Light kits, sheeting grade, and storage'),
    h(
      'p',
      null,
      'Type 2 barricades do not require steady-burn warning lights in daylight, but the plan or the state DOT may call for warning lights overnight or in low visibility. Spec out a light kit with each barricade if any portion of your work window is dark.',
    ),
    h(
      'p',
      null,
      'Sheeting condition matters at night. The MUTCD calls for retroreflective stripes, and the project spec names the ASTM type. Many buyers choose Type IV for highway-adjacent work. Sheeting often wears before the plastic body, so check it at night with a flashlight and replace it when it looks dull or torn.',
    ),
    h(
      'p',
      null,
      "For storage, nest A-frame Type 2 units in stacks of 6 against a wall, head-up. Don't lay them flat — long-term flat storage warps the rail mount on plastic frames and can cause the sheeting to delaminate at the edges.",
    ),

    h('h2', null, 'Compliance checklist before deployment'),
    h(
      'ul',
      null,
      h('li', null, 'Rail count: 2, both at 8"–12" tall, 24"–48" wide.'),
      h('li', null, 'Stripes: 6" alternating orange and white, sloped down to the side traffic should pass.'),
      h('li', null, 'Sheeting: retroreflective, matching the ASTM type in the project spec.'),
      h('li', null, 'Ballast: sand bag or built-in ballast per manufacturer; never use rebar through the base on a roadway.'),
      h('li', null, 'Lights: as the plan and the state DOT call for.'),
      h('li', null, 'Spacing: per the work zone TTC plan. MUTCD guidance is, in feet, no more than the speed limit in mph in a taper and twice that on a tangent.'),
    ),

    h('h2', null, 'Bottom line'),
    h(
      'p',
      null,
      "Type 2 is the workhorse barricade for jobs that have outgrown Type 1 but don't need Type 3. If the road is high-speed, the work crosses one shift, or you need clear overnight conspicuity — buy Type 2. Add ballast that suits the surface, and lights where the plan calls for them. Replace the sheeting when it looks dull or torn, as long as the frame is sound.",
    ),
  ),
  faqs: [
    {
      q: 'Is a Type 2 barricade the same as a Type II barricade?',
      a: 'Yes. "Type 2" and "Type II" are interchangeable spellings of the same MUTCD Section 6K.07 device — two horizontal rails on a single-post or A-frame base.',
    },
    {
      q: 'Can I use a Type 2 barricade to close a road?',
      a: 'Plan on Type 3 instead. The MUTCD says Type 3 barricades should be used to close a road, with an R11-2 ROAD CLOSED sign. Type 2 is a channelizing device, not a closure device.',
    },
    {
      q: 'What is the max speed for a Type 2 barricade?',
      a: 'The MUTCD does not cap Type 2 by speed. It points to Type 2 or Type 3 barricades on high-speed roads. Check the project spec, since some agencies ask for Type 3 there.',
    },
    {
      q: 'Do Type 2 barricades need lights overnight?',
      a: 'It depends on the plan and the state DOT. The stripes must be retroreflective, and warning lights are often added at night. Check your state DOT supplement for specifics.',
    },
    {
      q: 'How many Type 2 barricades do I need per job?',
      a: 'It depends on the closure geometry — MUTCD guidance (Section 6K.01) is, in feet, no more than the speed limit in mph in a taper and twice the speed limit on a tangent. Follow the spacing in the traffic control plan for the job.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
  ],
  relatedArticles: [
    'type-1-barricade-guide',
    'type-iii-barricade-vs-type-i-type-ii',
    'barricades-types-uses-guide',
  ],
}
