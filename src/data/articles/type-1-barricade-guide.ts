import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "type 1 barricade" (~500/mo, High comp, $25.18 bid).
 * Definitional "what is X" structure: precise MUTCD spec, where it fits,
 * how it differs from Type II / Type III, what to buy.
 */
export const articleType1BarricadeGuide: Article = {
  slug: 'type-1-barricade-guide',
  title: 'What Is a Type 1 Barricade? MUTCD Spec, Use Cases, and What to Buy',
  excerpt:
    'A Type 1 barricade is the simplest MUTCD barricade: a single horizontal rail mounted on an A-frame or single-post base, used for short-duration, low-speed work where a worker needs to channelize traffic but not close a road.',
  metaDescription:
    'Type 1 barricades explained — MUTCD §6F.63 spec, rail dimensions, where to use them vs Type II and Type III, and the right model for contractor work.',
  primaryKeyword: 'type 1 barricade',
  secondaryKeywords: [
    'type i barricade',
    'mutcd type 1 barricade',
    'single rail barricade',
    'a-frame barricade',
    'type 1 vs type 2 barricade',
    'low duration barricade',
  ],
  targetVolume: 500,
  datePublished: '2026-05-17',
  readMinutes: 7,
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A Type 1 barricade (sometimes written Type I) is the smallest of the three MUTCD-defined barricade tiers — a single horizontal rail, 8 to 12 inches tall, 24 to 48 inches long, mounted on an A-frame, single-post, or skid base. ',
      h('strong', null, 'It exists for short-duration, daytime, low-speed channelizing on residential streets, parking lots, and pedestrian work zones — not for road closures and not for nighttime highway work.'),
      ' This article walks through the exact MUTCD spec, where Type 1 fits in the barricade ladder, and what to buy for contractor use.',
    ),

    h('h2', null, 'The MUTCD definition'),
    h(
      'p',
      null,
      'MUTCD §6F.63 defines three barricade types by rail count and rail dimensions:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Type 1 '), '— one rail, 8" to 12" tall, 24" to 48" wide. Single-row alternating orange and white stripes.'),
      h('li', null, h('strong', null, 'Type 2 '), '— two rails, same dimensions per rail. Used for the same applications as Type 1 with greater visibility for higher-speed or longer-duration work.'),
      h('li', null, h('strong', null, 'Type 3 '), '— three rails, 8" to 12" tall, 48" to 96" wide, on dual supports. Used for road closures and detours.'),
    ),
    h(
      'p',
      null,
      'All three carry the same alternating 6" stripe pattern, retroreflective Type III or higher sheeting, and the orange-on-white color. The difference is rail count and the underlying support — which scales the practical visibility and stability.',
    ),

    h('h2', null, 'Where Type 1 fits — and where it does not'),
    h(
      'p',
      null,
      'Type 1 is the right choice when ALL of these are true:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Posted speed ≤ 35 mph (residential and low-speed collector)'),
      h('li', null, 'Daytime work only OR supplemental warning lights overnight'),
      h('li', null, 'Short duration: less than one work shift in one position'),
      h('li', null, 'Channelizing or pedestrian protection — not a road closure'),
      h('li', null, 'No positive impact protection required (use a barrier for that)'),
    ),
    h(
      'p',
      null,
      'Use Type 2 or Type 3 instead if:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Posted speed exceeds 35 mph — go Type 2 minimum'),
      h('li', null, 'You need road closure signage — Type 3 only, with R11-2 ROAD CLOSED panel'),
      h('li', null, 'Overnight without supplemental lighting — Type 2 minimum'),
      h('li', null, 'Long-duration installations (more than one shift in one location)'),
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
            h('td', { className: 'p-2' }, 'Max speed'),
            h('td', { className: 'p-2' }, '35 mph'),
            h('td', { className: 'p-2' }, '45 mph'),
            h('td', { className: 'p-2' }, 'No upper limit'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Duration'),
            h('td', { className: 'p-2' }, '< 1 shift'),
            h('td', { className: 'p-2' }, 'Short to intermediate'),
            h('td', { className: 'p-2' }, 'Any, including long-term'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Road closure use'),
            h('td', { className: 'p-2' }, 'No'),
            h('td', { className: 'p-2' }, 'No'),
            h('td', { className: 'p-2' }, 'Yes (with R11-2 panel)'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Stack height (5 units)'),
            h('td', { className: 'p-2' }, '~36"'),
            h('td', { className: 'p-2' }, '~60"'),
            h('td', { className: 'p-2' }, '~84"'),
          ),
        ),
      ),
    ),

    h('h2', null, 'Construction — what to look for'),
    h(
      'p',
      null,
      'A field-grade Type 1 barricade has four components:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Rail '), '— rotomolded polyethylene or plywood, 8"–12" × 24"–48" face. PE rails last 5–8 seasons; plywood soaks water and warps.'),
      h('li', null, h('strong', null, 'Sheeting '), '— Type III prismatic retroreflective (or higher). Orange/white 6" stripes, alternating, slanted at 45° downward toward the side traffic should pass.'),
      h('li', null, h('strong', null, 'Frame '), '— A-frame (hinged, folds flat for transport) or single-post slip-in. A-frame is the default contractor choice; single-post is lighter but tips in wind.'),
      h('li', null, h('strong', null, 'Base '), '— sandbag pocket, water-fill base, or integrated steel feet. Water-fill bases double as ballast and footprint expansion.'),
    ),
    h(
      'p',
      null,
      'Cheap commodity Type 1 barricades skip the prismatic sheeting and use lower-grade engineer-grade reflective tape. That is a citable error on NJDOT-inspected jobs. Confirm Type III prismatic or higher when buying.',
    ),

    h('h2', null, 'Where contractors deploy Type 1'),
    h(
      'p',
      null,
      'The five most common contractor use cases:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Sidewalk replacement '), '— channelize pedestrians around a wet-concrete pour. Pair with caution tape between barricades.'),
      h('li', null, h('strong', null, 'Driveway and curb work '), '— mark off a fresh cut for 4–8 hours of cure time. Single Type 1 across the apron.'),
      h('li', null, h('strong', null, 'Parking lot striping '), '— protect freshly-painted lines from drivers. Type 1 every 30–40 ft along the protected row.'),
      h('li', null, h('strong', null, 'Manhole and inlet work '), '— surround the open hole. Four Type 1 units form a square. (For a long-duration open inlet, upgrade to Type 2 or a barricade tape ring.)'),
      h('li', null, h('strong', null, 'Pedestrian channelizing through a work zone '), '— guide foot traffic past an open job site on a sidewalk replacement.'),
    ),

    h('h2', null, 'What to buy — three contractor profiles'),
    h(
      'h3',
      null,
      'Profile A: residential contractor (driveway, sidewalk, curb)',
    ),
    h(
      'ul',
      null,
      h('li', null, '8× Type 1, PE rail, A-frame, sandbag pocket'),
      h('li', null, 'Plus 4× Type 2 for shoulder work'),
    ),
    h(
      'h3',
      null,
      'Profile B: paving and parking lot contractor',
    ),
    h(
      'ul',
      null,
      h('li', null, '12× Type 1 with water-fill base'),
      h('li', null, '6× Type 2 for collector-street work'),
    ),
    h(
      'h3',
      null,
      'Profile C: municipal / utility crew',
    ),
    h(
      'ul',
      null,
      h('li', null, '6× Type 1 for sidewalk and pedestrian protection'),
      h('li', null, '10× Type 2 for general lane work'),
      h('li', null, '4× Type 3 for road closures'),
    ),

    h('h2', null, 'Common buying mistakes'),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Using Type 1 for road closure: '),
        'a Type 1 barricade across a road is not a closure — it is a channelizer. NJDOT and FHWA inspectors will cite this. Closures require Type 3 with the R11-2 ROAD CLOSED panel.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Skipping retroreflective sheeting tier: '),
        'engineer-grade tape is not MUTCD-compliant for new work. Prismatic Type III is the floor; Type IV or V is preferred for high-speed adjacent traffic.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Single-post bases on windy days: '),
        'a single-post Type 1 in 25+ mph wind tips. Use A-frame or weighted-base versions for any outdoor work, save the single-post for inside parking decks.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Mixing stripe direction: '),
        'MUTCD requires stripes to slant downward toward the side traffic should pass. A row of barricades with mixed stripe directions confuses drivers and is a citable inspection finding.',
      ),
    ),

    h('h2', null, 'Where to buy Type 1 barricades in NJ'),
    h(
      'p',
      null,
      'We stock Type 1 barricades with PE rails, prismatic Type III sheeting, and A-frame or water-fill bases, with same-day Central NJ delivery. Browse the ',
      h('a', { href: '/barricades' }, 'barricades and barriers category'),
      ' for individual units, or ',
      h('a', { href: '/contact' }, 'request a quote'),
      ' for a kit sized to your typical job mix. Need help picking Type 1 vs Type 2 vs Type 3 for a specific scenario? The ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'SiteMapPlanner'),
      ' generates an MUTCD-compliant work-zone layout with the right barricade tier in each position.',
    ),
    h(
      'p',
      null,
      'See also: ',
      h('a', { href: '/blog/type-iii-barricade-vs-type-i-type-ii' }, 'Type III vs Type I/II barricade comparison'),
      ', ',
      h('a', { href: '/blog/a-frame-barricades-guide' }, 'A-frame barricades guide'),
      ', and ',
      h('a', { href: '/blog/barricades-types-uses-guide' }, 'barricades types and uses'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'What is the difference between a Type 1 and Type 2 barricade?',
      a: 'Rail count and use case. A Type 1 has one horizontal rail; a Type 2 has two. Both follow the same rail dimensions per MUTCD §6F.63 (8–12" tall × 24–48" wide). Type 1 is for low-speed (≤35 mph), short-duration, daytime work. Type 2 extends to 45 mph and intermediate duration, and is preferred for any overnight work without supplemental lighting.',
    },
    {
      q: 'Can a Type 1 barricade be used to close a road?',
      a: 'No. Road closures require Type 3 barricades with the R11-2 ROAD CLOSED panel per MUTCD §6F.63. Using a Type 1 across a roadway is treated as channelizing only and will be cited as a non-compliant closure on a state DOT inspection.',
    },
    {
      q: 'How tall is a Type 1 barricade?',
      a: 'The rail itself is 8–12 inches tall; total deployed height (top of rail above ground) is typically 36–42 inches on an A-frame base. The exact height varies by base type — water-fill bases sit lower; tall A-frame stands push the rail to 48 inches.',
    },
    {
      q: 'Does a Type 1 barricade need retroreflective sheeting?',
      a: 'Yes — MUTCD §6F.63 requires retroreflective sheeting on both faces. Type III prismatic (or higher) is the practical minimum for new work; older engineer-grade tape is no longer compliant on most state DOT projects.',
    },
    {
      q: 'How many Type 1 barricades do I need for a sidewalk closure?',
      a: 'For a typical 30–60 ft sidewalk replacement, plan on 6–8 Type 1 units: one on each end across the sidewalk, plus 2–3 along each side to channelize foot traffic into the street or alternate path. Pair with caution tape strung between barricades.',
    },
    {
      q: 'What direction should the orange and white stripes face?',
      a: 'Stripes slant downward at 45 degrees toward the side traffic should pass. A row of barricades that all redirect drivers to the left will have stripes slanting down-and-left; a closure that needs traffic to go right has stripes slanting down-and-right. Mixed stripe directions in one row is a common inspection finding.',
    },
    {
      q: 'Are Type 1 barricades crash-rated?',
      a: 'No. Type 1 (and Type 2 and Type 3) are channelizing devices, not crash-tested barriers. For positive impact protection use a water-filled jersey barrier (TL-1/2), a concrete jersey barrier (TL-3+), or steel guardrail. The barricade types only define visibility, not crashworthiness.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
    { label: 'Accessories & Hardware', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'type-iii-barricade-vs-type-i-type-ii',
    'a-frame-barricades-guide',
    'barricades-types-uses-guide',
  ],
}
