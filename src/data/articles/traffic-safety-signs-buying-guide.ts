import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "traffic safety signs" (~500/mo, High comp, $25.88 bid).
 * Commercial buying guide angle - sheeting grades, sizes, sign-stand pairings.
 * Pairs with regulatory traffic-control-signs-mutcd-guide as the consumer-side
 * shopping piece, FAQ-heavy AEO format.
 */
export const articleTrafficSafetySignsBuyingGuide: Article = {
  slug: 'traffic-safety-signs-buying-guide',
  title: 'Traffic Safety Signs: A Contractor Buying Guide',
  excerpt:
    'Traffic safety signs are MUTCD-compliant warning, regulatory, and guide signs - usually orange (warning) or red (regulatory) for active work zones. Specs that matter: aluminum thickness, sheeting grade, and the stand they sit on.',
  metaDescription:
    'Traffic safety signs buying guide for contractors. Sheeting grades (Type IV, VIII, XI), sizes, sign stand pairings, and the most-used signs in a typical work-zone kit.',
  primaryKeyword: 'traffic safety signs',
  secondaryKeywords: [
    'traffic safety signs for sale',
    'work zone signs',
    'construction safety signs',
    'roadway safety signs',
    'orange diamond signs',
    'reflective safety signs',
    'MUTCD safety signs',
  ],
  targetVolume: 500,
  datePublished: '2026-05-06',
  dateModified: '2026-12-28',
  readMinutes: 7,
  heroImage: '/photos/blog/traffic-safety-signs-buying-guide.webp',
  heroAlt: 'White speed limit 10 mph sign',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Traffic safety signs are ',
      h('strong', null, 'MUTCD-compliant warning, regulatory, and temporary-traffic-control signs'),
      ' - the orange diamonds, red octagons, and white rectangles you see around active work zones. Buying them well comes down to four specs: aluminum thickness, reflective sheeting grade, sign size, and the stand or post they mount on. This is what to look for in 2026.',
    ),

    h('h2', null, 'The four sign categories you actually buy'),
    h('p', null, 'Suppliers stock dozens of variations, but most contractor purchases fall into four buckets:'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Warning (W-series): '), 'orange diamond, black legend. "Road Work Ahead" (W20-1), "Lane Closed Ahead" (W20-5), "Flagger Ahead" (W20-7), "Detour" (W20-2). Used to alert drivers to upcoming conditions.'),
      h('li', null, h('strong', null, 'Regulatory (R-series): '), 'usually white with red or black legend. "Stop" (R1-1), "Yield" (R1-2), "Do Not Enter" (R5-1), "Lane Use" (R3 series). Drivers must obey - violations are enforceable.'),
      h('li', null, h('strong', null, 'Guide (mostly D- and M-series): '), 'signs for directions, routes and services, often green or blue. Less common in TTC kits.'),
      h('li', null, h('strong', null, 'Project-specific custom signs: '), 'company-branded "Caution: Crew Working" boards, custom detour wording, project-name signs. Usually printed on aluminum or vinyl-overlay over a blank.'),
    ),

    h('h2', null, 'Aluminum thickness'),
    h('p', null, 'Sign blanks are commonly sold in these thicknesses. Thicker blanks are stiffer and heavier, so larger signs usually need them.'),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h('thead', null, h('tr', null,
          h('th', { className: 'text-left p-2 border-b' }, 'Thickness'),
          h('th', { className: 'text-left p-2 border-b' }, 'Use'),
          h('th', { className: 'text-left p-2 border-b' }, 'Notes'),
        )),
        h('tbody', null,
          h('tr', null, h('td', { className: 'p-2' }, '0.063" (light)'), h('td', { className: 'p-2' }, 'Small signs, such as 12 x 18 in parking signs'), h('td', { className: 'p-2' }, 'Bends more easily at larger sizes')),
          h('tr', null, h('td', { className: 'p-2' }, '0.080" (standard)'), h('td', { className: 'p-2' }, 'Most road and work zone signs'), h('td', { className: 'p-2' }, 'The usual choice')),
          h('tr', null, h('td', { className: 'p-2' }, '0.125" (heavy)'), h('td', { className: 'p-2' }, 'Large panels'), h('td', { className: 'p-2' }, 'Heavier to carry and mount')),
        ),
      ),
    ),
    h('p', null, 'For temporary work-zone use, 0.080" is the default - rigid enough to survive truck-bed transport, light enough to redeploy. Specify 0.125" only for permanent installations or sign assemblies that will sit unattended in high-wind locations.'),

    h('h2', null, 'Reflective sheeting grade matters more than the sign'),
    h(
      'p',
      null,
      'The sheeting on a sign is what makes it visible at night. ASTM D4956 sorts reflective sheeting into types, from Type I to Type XI. The number is a label, not a score: each type has its own performance table. Many project specs ask for ',
      h('strong', null, 'Type IV ("high intensity prismatic") or better on work-zone signs'),
      '. Other prismatic types, such as VIII, IX and XI, are also sold. Signs used at night need to be retroreflective or lighted. Check the project spec for the type.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Type I (engineer grade): '), 'the most basic type. The federal manual does not allow it for black on orange or black on yellow warning signs. It is common on private property signs.'),
      h('li', null, h('strong', null, 'Type IV (HIP - high intensity prismatic): '), 'a common starting point. Most contractor catalog signs default to this.'),
      h('li', null, h('strong', null, 'Type VIII, IX and XI: '), 'other prismatic sheetings, each with its own strengths by viewing distance and angle. Buy the one the project spec names.'),
      h('li', null, h('strong', null, 'Type VI: '), 'a flexible vinyl type made for roll-up signs, cone collars and post bands.'),
    ),

    h('h2', null, 'Standard sizes'),
    h('p', null, 'MUTCD specifies sign sizes by road type. The two most common contractor sizes are 36" and 48":'),
    h('ul', null,
      h('li', null, h('strong', null, '30" diamond: '), 'minor / residential roads only. Avoid if you might land on a state route.'),
      h('li', null, h('strong', null, '36" diamond: '), 'standard for most TTC work. Fits state routes, county roads, and residential.'),
      h('li', null, h('strong', null, '48" diamond: '), 'expressway / freeway use.'),
    ),
    h('p', null, 'Check the MUTCD size table and the project spec for the road type before you order. The larger size is the safer choice when a sign will move between jobs.'),

    h('h2', null, 'Sign stands - the half of the purchase contractors forget'),
    h(
      'p',
      null,
      'A sign without a stand is just a piece of aluminum. Match the stand to the wind exposure and how often you will move the sign:',
    ),
    h('ul', null,
      h('li', null, h('strong', null, 'Spring-base / dual-spring: '), 'absorbs gusts and bounces back. The default stand for portable TTC.'),
      h('li', null, h('strong', null, 'X-base with sandbag: '), 'heavier, more stable in high wind, but slower to deploy.'),
      h('li', null, h('strong', null, 'Tripod: '), 'collapsible frame that folds for transport.'),
      h('li', null, h('strong', null, 'Driveable post: '), 'permanent ground-driven post for fixed signs. Not for daily redeploy.'),
    ),

    h('h2', null, "What to put in a starter sign kit"),
    h('p', null, 'A typical contractor doing local-road and state-route work needs about 6-8 sign types on the truck. Below is the high-utility starter set, all 36" diamond, 0.080" aluminum, Type IV+ sheeting:'),
    h('ul', null,
      h('li', null, '2x W20-1 "Road Work Ahead"'),
      h('li', null, '2x W20-5 "Right/Left Lane Closed Ahead"'),
      h('li', null, '2x W20-7 "Flagger Ahead"'),
      h('li', null, '1x W20-2 "Detour"'),
      h('li', null, '1x STOP/SLOW paddle for each flagger'),
      h('li', null, '1x R5-1 "Do Not Enter"'),
      h('li', null, '6x spring-base sign stands'),
    ),

    h('h2', null, 'Custom-printed signs'),
    h('p', null, 'For company-branded signs ("ABC Paving - Crew Working") or job-specific detour wording, suppliers print on a blank using vinyl overlay or direct UV print. If your project plan calls for project-specific signs, ask the supplier for the lead time and order before the job clock starts.'),
  ),
  faqs: [
    {
      q: 'What is the minimum reflective sheeting grade for traffic safety signs?',
      a: 'It depends on the project spec. ASTM D4956 Type IV (high intensity prismatic) is a common choice for temporary traffic control signs, and many specs name it or something brighter. Check the spec and the supplier data sheet before you order.',
    },
    {
      q: 'What size sign should I buy for state-route work?',
      a: '36" diamond is the standard for state routes, county roads, and most residential work. 48" is common on freeways. Check the MUTCD size table and the project spec.',
    },
    {
      q: 'How long do traffic safety signs last?',
      a: 'No single figure holds for every sign. Sun, handling, storage and sheeting type all matter. Check signs at night with headlights, and replace any that look dull, patchy, badly faded, torn or bent. If a project spec sets a reflectivity level, have the sign measured.',
    },
    {
      q: 'Can I print my own custom traffic safety signs?',
      a: 'For company-branding or project-specific wording: yes, your supplier can print custom vinyl on a blank. For MUTCD-standard signs (W20-1, R1-1, etc.): buy the standard - the legend, dimensions, and color must match the MUTCD specification, and DIY prints almost always fail an inspection.',
    },
    {
      q: 'What is the difference between regulatory and warning signs?',
      a: 'Warning signs (orange diamonds, W-series) alert drivers to upcoming conditions but do not require compliance. Regulatory signs (R-series, usually rectangles) impose enforceable rules - stop, yield, lane use, speed limits. Both belong in a TTC kit; they serve different roles.',
    },
    {
      q: 'Do I need a sign stand or can I lean signs on a barricade?',
      a: 'Use a stand or a proper mount. The MUTCD sets mounting heights that depend on the location and the type of support, so check Part 6 and the plan. A sign can be fixed to a barricade if the combination is crashworthy and the bottom of the sign is at least 1 ft above the road. Do not just lean it there, because it can fall or blow into traffic.',
    },
  ],
  relatedProducts: [
    { label: 'Traffic Signs', path: '/work-zone-signs' },
    { label: 'Sign Stands', path: '/work-zone-signs' },
    { label: 'Cones', path: '/traffic-cones-for-sale' },
    { label: 'Get a Quote', path: '/contact' },
  ],
  relatedArticles: [
    'traffic-control-signs-mutcd-guide',
    'pedestrian-crossing-signs-mutcd-guide',
    'traffic-signs-for-sale-buying-guide',
  ],
}
