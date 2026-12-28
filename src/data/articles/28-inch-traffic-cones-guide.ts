import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "28 inch traffic cones" / "28 traffic cones" (~500/mo, High comp).
 * FAQ-heavy AEO structure. Answers every common 28-inch buying / spec
 * question directly so it can pull featured-snippet / AI-answer real estate.
 */
export const article28InchTrafficConesGuide: Article = {
  slug: '28-inch-traffic-cones-guide',
  title: '28-Inch Traffic Cones: Spec Sheet, MUTCD Use, and What to Buy',
  excerpt:
    'The 28-inch traffic cone is the default size on most U.S. road work. Here is the spec, the MUTCD use case, base-weight options, reflective bands for night use, and a starter-kit list, answered as a quick FAQ.',
  metaDescription:
    '28-inch traffic cones: MUTCD height and band rules, base-weight options, weights, and what to buy. Quick-answer FAQ for contractors.',
  primaryKeyword: '28 inch traffic cones',
  secondaryKeywords: [
    '28 traffic cones',
    '28 inch cones',
    '28 inch safety cones',
    '28 inch road cones',
    '28 inch orange cones',
  ],
  targetVolume: 500,
  datePublished: '2026-05-13',
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/28-inch-traffic-cones-guide.webp',
  heroAlt: 'Orange cone with two white reflective bands, more cones behind it',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A 28-inch traffic cone is a fluorescent-orange PVC cone, 28 inches tall, with a separate or molded-in weighted base, typically about 7 lb in total, and one or two white reflective collars. ',
      h('strong', null, 'It meets the MUTCD cone height minimum (Section 6K.03) on roads of any speed, day or night, when it carries the two white reflective bands needed for night use.'),
      ' Below: every common spec, use, and buying question, answered directly.',
    ),

    h('h2', null, 'What a 28-inch traffic cone is (the spec, fast)'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Height:'), ' 28 in (711 mm) tip to ground'),
      h('li', null, h('strong', null, 'Body:'), ' Fluorescent-orange PVC, single piece'),
      h('li', null, h('strong', null, 'Base:'), ' Separate or molded rubber, about 7 lb for the whole cone as standard (5.5 lb light; 10 lb heavy)'),
      h('li', null, h('strong', null, 'Reflective collars:'), ' Two white bands for night use: 6 in wide near the top, 4 in wide below it. Plain or single-collar cones are for daytime'),
      h('li', null, h('strong', null, 'Sheeting:'), ' The MUTCD does not name an ASTM sheeting type for cones. Many project specs do, often ASTM D4956 Type IV, so check yours'),
      h('li', null, h('strong', null, 'Stackable:'), ' Yes, 25–30 cones per typical pickup-bed stack'),
    ),

    h('h2', null, 'When 28-inch cones are the right call'),
    h(
      'p',
      null,
      'Use 28-inch cones for:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Daytime road work at any posted speed'),
      h('li', null, 'Night road work, with both reflective bands in place'),
      h('li', null, 'Utility / underground / sidewalk excavation'),
      h('li', null, 'Most parking-lot striping where you want visibility from a passing road'),
      h('li', null, 'Event lane management on town streets'),
    ),
    h(
      'p',
      null,
      'When to consider something bigger: the MUTCD does not require a 36-inch cone at any speed, but some agencies and project specs ask for 36-inch cones or drums on high-speed roads. Many crews choose them there because they are easier to see. See the ',
      h('a', { href: '/blog/road-cones-vs-traffic-cones' }, 'cone height guide'),
      ' for the speed-by-height table.',
    ),

    h('h2', null, 'Quick-answer FAQ — 28-inch buying questions'),

    h('h3', null, 'What grades do 28-inch traffic cones come in?'),
    h(
      'p',
      null,
      'Three grades cover most purchases:',
    ),
    h(
      'ul',
      null,
      h('li', null, '28-inch, about 5.5 lb total, single collar (parking-lot grade)'),
      h('li', null, '28-inch, about 7 lb total, double collar, ASTM Type IV (contractor grade)'),
      h('li', null, '28-inch, about 10 lb total, double collar, higher-grade sheeting such as Type IX (premium)'),
    ),

    h('h3', null, 'What does a 28-inch traffic cone weigh?'),
    h(
      'p',
      null,
      'Suppliers list the weight of the whole cone, base included. Common 28-inch weights:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'About 5.5 lb (light-duty)'),
      h('li', null, 'About 7 lb (contractor standard)'),
      h('li', null, 'About 10 lb (windy sites)'),
    ),

    h('h3', null, 'Are 28-inch traffic cones MUTCD compliant?'),
    h(
      'p',
      null,
      'Yes, provided the cone is predominantly orange and is retroreflective or lighted for night use. MUTCD Section 6K.03 sets 28 inches as the minimum for freeways and other high-speed roads and for all night work. Low-speed daytime work can use 18-inch cones. At night, a 28-inch cone needs a 6-inch white band 3 to 4 inches from the top and a 4-inch white band about 2 inches below it.',
    ),

    h('h3', null, 'What is the difference between 28-inch and 36-inch traffic cones?'),
    h(
      'p',
      null,
      '36-inch cones are taller, easier to see at a distance, and usually heavier (10 to 12 lb vs. 7 lb). The MUTCD does not require them at any speed, but some agencies and project specs do for freeway or night work. 28-inch cones are lighter and easier to load and store. Many contractors run a mixed kit and pull the 36-inch cones when the job spec asks for them.',
    ),

    h('h3', null, 'How many 28-inch cones do I need for a lane closure?'),
    h(
      'p',
      null,
      'For a single-lane closure on a 40 mph road with a 12-ft lane, the merging taper is 320 ft. At a maximum of 40 ft between cones, that is 9 cones. A 400 ft buffer and work area at up to 80 ft adds 5, and the downstream taper adds a few more, so plan on roughly 17 cones plus 25% spares, or about 22. A faster road or a longer work area pushes the count higher. The full math is in the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'cone-count guide for lane closures'),
      ', and the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'cone taper calculator'),
      ' will compute it from a job description.',
    ),


    h('h3', null, 'How heavy should a 28-inch cone be?'),
    h(
      'p',
      null,
      'Match the weight to the work zone:',
    ),
    h(
      'ul',
      null,
      h('li', null, '5.5 lb: indoor / yard / parking-lot only'),
      h('li', null, '7 lb: general road work (a common contractor choice)'),
      h('li', null, '10 lb: faster roads and windy days'),
      h('li', null, 'Add a sandbag or ballast ring when wind or truck wash moves the cones'),
    ),

    h('h3', null, 'Can I use 28-inch cones at night?'),
    h(
      'p',
      null,
      'Yes. 28 inches is the MUTCD minimum cone height for night use, at any posted speed. The cone must be retroreflective or lighted. The band pattern for this size is a 6-inch white band 3 to 4 inches from the top, with a 4-inch white band about 2 inches below it. Check the project spec for the sheeting type and for any request for taller cones.',
    ),

    h('h3', null, 'How long do 28-inch traffic cones last?'),
    h(
      'p',
      null,
      'There is no fixed life. It depends on sun, how often the cone is hit, and storage. Look at the cone instead of the calendar: replace it when the orange looks pink or pale, the collar is peeling or dull, or the body is cracked. Storing cones out of direct sun helps them last.',
    ),

    h('h3', null, 'Are 28-inch cones the same as "28 traffic cones"?'),
    h(
      'p',
      null,
      'Yes — "28 traffic cones" and "28 inch traffic cones" describe the same product. The shorter phrasing is common in catalog listings and Google searches; the long form is what shows up on inspection paperwork.',
    ),

    h('h2', null, 'Starter kit: a small contractor\'s 28-inch set'),
    h(
      'p',
      null,
      'If a contractor were starting from zero and needed a 28-inch cone inventory that covers most short-duration jobs, a working list is:',
    ),
    h(
      'ul',
      null,
      h('li', null, '24× 28-inch, about 7 lb total, double collar (Type IV) — the workhorse'),
      h('li', null, '6× 28-inch, about 10 lb total, double collar, for windy sites and faster roads'),
      h('li', null, 'A flat-stack truck rack — keeps the cones clean and prevents the body-to-base joint from fatiguing'),
      h('li', null, 'A small box of replacement reflective collars — the sheeting wears before the body does'),
    ),
    h(
      'p',
      null,
      'Add a couple of 36-inch cones (see the ',
      h('a', { href: '/blog/large-traffic-cones-buying-guide' }, 'large cones guide'),
      ') if your project specs ask for them.',
    ),

  ),
  faqs: [
    {
      q: 'What is a 28-inch traffic cone used for?',
      a: 'Lane closures, tapers, and work areas on public roads, by day or at night with both reflective bands. It is a very common cone size on U.S. road construction.',
    },
    {
      q: 'Is a 28-inch traffic cone MUTCD-compliant?',
      a: 'Yes, when it is predominantly orange and, for night use, carries the 6-inch and 4-inch white retroreflective bands. MUTCD Section 6K.03 sets 28 inches as the minimum for high-speed roads and for all night work. It names no ASTM sheeting type, so check the project spec for that.',
    },
    {
      q: 'Which 28-inch cone grade should I buy?',
      a: 'For road work, buy contractor grade: a 7 lb cone and a double collar, with the sheeting type your project spec names. A lighter 5.5 lb cone with a single collar is parking-lot grade. A 10 lb cone helps on windy sites.',
    },
    {
      q: 'How much does a 28-inch traffic cone weigh?',
      a: 'About 7 lb for the usual contractor cone, base included. Lighter versions are about 5.5 lb and heavy ones about 10 lb.',
    },
    {
      q: 'Are 28-inch cones legal at night?',
      a: 'Yes, at any posted speed, when the cone has its two white reflective bands or is lighted. The MUTCD does not require 36-inch cones at night, though a project spec may.',
    },
    {
      q: 'What is the difference between 28-inch and 18-inch traffic cones?',
      a: 'The MUTCD allows 18-inch cones for daytime work on low-speed roads (40 mph and below). 28 inches is the minimum for high-speed roads and for all night work, so a 28-inch cone covers more jobs.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Flares, Markers & Flags', path: '/work-zone-signs' },
  ],
  relatedArticles: [
    'road-cones-vs-traffic-cones',
    'large-traffic-cones-buying-guide',
    'how-many-cones-for-lane-closure',
  ],
}
