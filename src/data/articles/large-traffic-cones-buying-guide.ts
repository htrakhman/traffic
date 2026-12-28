import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "large traffic cones" (~5,000/mo, High comp, $6.74 bid).
 * Commercial size comparison angle - which "large" cone (28", 36", 42")
 * for which job, with prices and crew-loadout recommendations.
 */
export const articleLargeTrafficConesBuyingGuide: Article = {
  slug: 'large-traffic-cones-buying-guide',
  title: 'Large Traffic Cones: 28" vs 36" vs 42" - What to Buy in 2026',
  excerpt:
    'Large traffic cones means anything 28" or taller. Here is what 28", 36", and 42" cones weigh, how they compare, and which size is right for residential, state-route, and freeway work.',
  metaDescription:
    'Large traffic cones compared - 28" vs 36" vs 42" sizes, weights, collars, and use cases. Contractor buying guide for highway and freeway work zones.',
  primaryKeyword: 'large traffic cones',
  secondaryKeywords: [
    'big traffic cones',
    'tall traffic cones',
    'large orange cones',
    'big orange cones',
    '36 inch traffic cones',
    '42 inch traffic cones',
    'large safety cones',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-05',
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/large-traffic-cones-buying-guide.webp',
  heroAlt: 'Tall orange cone with white bands in front of hazard striped boards',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Large traffic cones - the ones contractors actually buy for road work - are ',
      h('strong', null, '28", 36", or 42" tall and weigh 7 to 15 lb'),
      '. The size you need depends on the speed of the road, the wind exposure, and the kind of inspector you expect. Below are the trade-offs at each size and a sample loadout for a typical contractor crew.',
    ),

    h('h2', null, 'The three sizes that matter'),
    h(
      'p',
      null,
      'When suppliers say "large traffic cone" they almost always mean one of three sizes:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '28-inch: '), 'the workhorse for local-road work and parking-lot striping. It is also the MUTCD minimum for high-speed roads and all night use. Lighter to handle, easier to stack, fits more on a truck.'),
      h('li', null, h('strong', null, '36-inch: '), 'a common choice for state routes and freeway work zones because drivers see it sooner. The MUTCD does not require it at any speed, but some project specs do.'),
      h('li', null, h('strong', null, '42-inch: '), 'used when the cone needs to be visible above a passing tractor-trailer cab - usually freeway lane shifts, paving operations, and very high-speed work. Specialty item; most yards do not stock these.'),
    ),
    h('p', null, 'Anything under 28" is a parking cone, not a "large" cone in the contractor sense. The MUTCD allows 18" cones on the road only by day at low speed.'),

    h('h2', null, 'Side-by-side: size, weight, collars, use'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Size'),
            h('th', { className: 'text-left p-2 border-b' }, 'Weight'),
            h('th', { className: 'text-left p-2 border-b' }, 'Night bands'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best for'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, '28"'), h('td', { className: 'p-2' }, '7 lb'), h('td', { className: 'p-2' }, '6" + 4" white'), h('td', { className: 'p-2' }, 'Local roads, residential, general use')),
          h('tr', null, h('td', { className: 'p-2' }, '28"'), h('td', { className: 'p-2' }, '10 lb'), h('td', { className: 'p-2' }, '6" + 4" white'), h('td', { className: 'p-2' }, 'Local roads with truck wash')),
          h('tr', null, h('td', { className: 'p-2' }, '36"'), h('td', { className: 'p-2' }, '10 lb'), h('td', { className: 'p-2' }, 'One 6" + one 4"'), h('td', { className: 'p-2' }, 'State routes, faster roads')),
          h('tr', null, h('td', { className: 'p-2' }, '36"'), h('td', { className: 'p-2' }, '12 lb'), h('td', { className: 'p-2' }, 'One 6" + one 4"'), h('td', { className: 'p-2' }, 'Freeway')),
          h('tr', null, h('td', { className: 'p-2' }, '42"'), h('td', { className: 'p-2' }, '15 lb'), h('td', { className: 'p-2' }, 'At least two orange and two white stripes, 4-6" wide'), h('td', { className: 'p-2' }, 'Above-cab visibility, paving')),
        ),
      ),
    ),

    h('h2', null, 'How to pick a size'),
    h('h3', null, 'Pick 28" if'),
    h(
      'ul',
      null,
      h('li', null, 'You work mostly on local streets and in parking lots, or the project spec accepts 28" on faster roads.'),
      h('li', null, 'You need to fit a lot of cones on a small truck - 28" stacks tighter than 36".'),
      h('li', null, 'The cones will mostly live in a parking-lot striping/event-lay-out role.'),
    ),
    h('h3', null, 'Pick 36" if'),
    h(
      'ul',
      null,
      h('li', null, 'You work on fast roads and want more visibility, or the project spec calls for 36".'),
      h('li', null, 'Your work zone may be inspected by state, county, or municipal personnel.'),
      h('li', null, 'You want one cone size and your project specs often ask for 36".'),
    ),
    h('h3', null, 'Pick 42" if'),
    h(
      'ul',
      null,
      h('li', null, 'You do paving, milling, or freeway lane shifts where cones need to be seen over a Class 8 truck.'),
      h('li', null, 'You\'ve been spec\'d for 42" by an engineer - this happens occasionally on bridge or freeway work.'),
      h('li', null, 'You accept a higher cost - 42" cones cost more than 36" for the same coverage.'),
    ),

    h('h2', null, 'PVC body vs. all-rubber'),
    h(
      'p',
      null,
      'Most "large" cones are made one of two ways:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'PVC cone body + recycled-rubber base: '), 'the standard. Lower cost and a bright orange. PVC gets stiffer in the cold and can crack if dropped.'),
      h('li', null, h('strong', null, 'All-rubber, one-piece: '), 'tougher in cold weather, takes more abuse before splitting. Heavier, with a slightly duller orange.'),
    ),
    h(
      'p',
      null,
      'For cold winter conditions, the all-rubber 36" cone is the right buy if you store outside. PVC is fine if cones live in a heated bay.',
    ),

    h('h2', null, 'Sample crew loadout'),
    h(
      'p',
      null,
      'For a 2-truck crew doing typical contractor work, a reasonable loadout is:',
    ),
    h(
      'ul',
      null,
      h('li', null, '40 x 36" 10 lb cones with 6" and 4" bands - the daily driver. Use these for any state-route job.'),
      h('li', null, '15 x 28" 7 lb cones for residential and parking-lot work. Lighter to handle, faster to set/strike.'),
      h('li', null, '5 x 36" 12 lb cones for windy days and freeway work.'),
      h('li', null, 'Skip 42" unless you have a specific job that requires them. They\'re a niche size.'),
    ),
    h('p', null, 'Store the kit out of the sun, check it each season, and replace cones that have faded or cracked.'),

    h('h2', null, 'What "large" actually means in product listings'),
    h(
      'p',
      null,
      'Marketing language varies. When you read "large traffic cone," "big orange cone," or "tall traffic cone" on a listing, decode it like this:',
    ),
    h(
      'ul',
      null,
      h('li', null, '"Large" or "big" or "tall" almost always means 28" or 36".'),
      h('li', null, '"Extra-large" or "extra-tall" usually means 42".'),
      h('li', null, '"Heavy duty" usually means about 10-12 lb total, regardless of height.'),
      h('li', null, '"Highway" usually means 28" or 36" with two reflective bands. The MUTCD minimum for high-speed roads is 28".'),
    ),
    h(
      'p',
      null,
      'When in doubt, look at the spec sheet for the actual height in inches and the actual cone weight in pounds. Marketing labels are not standardized.',
    ),
  ),
  faqs: [
    {
      q: 'What are large traffic cones?',
      a: 'In contractor usage, "large traffic cones" means cones 28 inches or taller. The standard sizes are 28", 36", and 42". Smaller cones are mostly for parking lots. The MUTCD allows 18" cones on the road only by day at low speed.',
    },
    {
      q: 'What spec should a 36-inch traffic cone have?',
      a: 'For night use the MUTCD calls for a 6" white band 3" to 4" from the top and a 4" white band about 2" below it. It sets no cone weight. Many crews use a 10 lb cone on state routes and 12 lb on freeways.',
    },
    {
      q: 'How tall is the largest traffic cone?',
      a: 'Standard production sizes top out at 42 inches. A few specialty makers do 48" cones for very high-speed lane shifts, but they are rare and most contractors will never need one. The 36" cone is the practical maximum for daily use.',
    },
    {
      q: 'How much do large traffic cones weigh?',
      a: 'A 28" weighs 7-10 lb. A 36" weighs 10-12 lb. A 42" weighs 12-15 lb. The weight is in the rubber base, not the cone body - the body is 1-2 lb of PVC across all sizes.',
    },
    {
      q: 'Do I need 36-inch cones or are 28-inch enough?',
      a: '28" is enough for the MUTCD at any speed, day or night, as long as the cones are retroreflective or lighted at night. The MUTCD does not require 36" cones. Many crews still choose 36" on highways because they are easier to see, and some project specs call for them, so check the spec first.',
    },
    {
      q: 'How many large traffic cones should I buy?',
      a: 'For a typical contractor crew, plan on 50-60 cones total: 40x 36" for state-route work, 15x 28" for local-road work, and 5x extra for damage replacement. Check the count against the taper length and work area on your plan.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'highway-cones-guide',
    'traffic-cones-buying-guide',
    'traffic-safety-cones-pillar-guide',
  ],
}
