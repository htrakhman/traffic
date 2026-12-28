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
    'Type 1 barricades explained — MUTCD Section 6K.07 spec, rail dimensions, where to use them vs Type II and Type III, and the right model for contractor work.',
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
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/type-1-barricade-guide.webp',
  heroAlt: 'Type I barricade with one striped rail on two legs',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A Type 1 barricade (sometimes written Type I) is the smallest of the three MUTCD-defined barricade tiers — a single striped rail, 8 to 12 inches wide and at least 24 inches long, mounted on an A-frame, single-post, or skid base. ',
      h('strong', null, 'It exists for short-duration, daytime, low-speed channelizing on residential streets, parking lots, and pedestrian work zones — not for road closures and not for nighttime highway work.'),
      ' This article walks through the exact MUTCD spec, where Type 1 fits in the barricade ladder, and what to buy for contractor use.',
    ),

    h('h2', null, 'The MUTCD definition'),
    h(
      'p',
      null,
      'MUTCD Section 6K.07 (11th edition) defines three barricade types by rail count and rail dimensions:',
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
      'All three carry the same orange and white retroreflective stripes, 6" wide at 45 degrees (4" is allowed when the rail is under 36" long). Check the project spec for the sheeting type. The difference is rail count and the underlying support — which scales the practical visibility and stability.',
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
      h('li', null, 'Low-speed roads (residential and low-speed collector)'),
      h('li', null, 'Daytime work only OR supplemental warning lights overnight'),
      h('li', null, 'Short duration: less than one work shift in one position'),
      h('li', null, 'Channelizing or pedestrian guidance — not a road closure'),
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
      h('li', null, 'High-speed roads: the MUTCD points to Type 2 or Type 3'),
      h('li', null, 'You need road closure signage — Type 3 only, with R11-2 ROAD CLOSED panel'),
      h('li', null, 'Overnight on a road where you want more reflective area: Type 2 or 3'),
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
            h('td', { className: 'p-2' }, 'Road speed'),
            h('td', { className: 'p-2' }, 'Low-speed roads'),
            h('td', { className: 'p-2' }, 'Low- or high-speed roads'),
            h('td', { className: 'p-2' }, 'Low- or high-speed roads'),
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
      h('li', null, h('strong', null, 'Rail '), '— rotomolded polyethylene or plywood, 8"–12" × 24"–48" face. PE rails do not soak up water; plywood does, and it warps.'),
      h('li', null, h('strong', null, 'Sheeting '), '— retroreflective; the ASTM type comes from the project spec. Orange/white 6" stripes, alternating, slanted at 45° downward toward the side traffic should pass.'),
      h('li', null, h('strong', null, 'Frame '), '— A-frame (hinged, folds flat for transport) or single-post slip-in. A-frame is the default contractor choice; single-post is lighter but tips in wind.'),
      h('li', null, h('strong', null, 'Base '), '— sandbag pocket, water-fill base, or integrated steel feet. Water-fill bases double as ballast and footprint expansion.'),
    ),
    h(
      'p',
      null,
      'Cheap commodity Type 1 barricades skip the prismatic sheeting and use lower-grade engineer-grade reflective tape. Check the project spec for the sheeting type, and confirm it on the spec sheet when buying.',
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
      h('li', null, h('strong', null, 'Driveway and curb work '), '— mark off a fresh cut while it cures. Single Type 1 across the apron.'),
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
      h('li', null, '6× Type 1 for sidewalk and pedestrian routing'),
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
        'a Type 1 barricade across a road is not a closure — it is a channelizer. The MUTCD says Type 3 barricades should be used to close a road, with the R11-2 ROAD CLOSED sign.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Skipping retroreflective sheeting tier: '),
        'the stripes must be retroreflective, and many project specs name an ASTM type. Check before you order.',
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
        'MUTCD requires stripes to slant downward toward the side traffic should pass. A row of barricades with mixed stripe directions confuses drivers.',
      ),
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
      a: 'Rail count and use case. A Type 1 has one horizontal rail; a Type 2 has two. Both follow the same rail dimensions per MUTCD Section 6K.07 (8–12" wide and at least 24" long). Type 1 is mostly used for short work on low-speed roads. The MUTCD points to Type 2 or 3 on high-speed roads, and the second rail gives more reflective area at night.',
    },
    {
      q: 'Can a Type 1 barricade be used to close a road?',
      a: 'No. The MUTCD (Section 6K.07) says Type 3 barricades should be used to close a road, with the R11-2 ROAD CLOSED sign. A Type 1 is a channelizing device.',
    },
    {
      q: 'How tall is a Type 1 barricade?',
      a: 'The rail itself is 8–12 inches tall; total deployed height (top of rail above ground) is typically 36–42 inches on an A-frame base. The exact height varies by base type — water-fill bases sit lower; tall A-frame stands push the rail to 48 inches.',
    },
    {
      q: 'Does a Type 1 barricade need retroreflective sheeting?',
      a: 'Yes. The MUTCD calls for retroreflective orange and white stripes on the rail. The ASTM sheeting type comes from the project or state spec, so check it before you order.',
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
      a: 'No. Type 1 (and Type 2 and Type 3) are channelizing devices, not crash-tested barriers. Most water-filled units are channelizing devices too. For protection from vehicles, use a specific barrier model that was crash-tested, install it exactly as tested, and get its test level and acceptance letter. The barricade types only define visibility, not crashworthiness.',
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
