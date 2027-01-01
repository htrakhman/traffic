import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "weighted traffic cones" (~500/mo, High comp, $7.99 bid).
 * Secondary: heavy duty traffic cones, weighted base cones, wind-resistant cones.
 * Pillar buying guide: cone weight matrix, when weight matters,
 * how to add weight to existing cones, what to buy.
 */
export const articleWeightedTrafficConesGuide: Article = {
  slug: 'weighted-traffic-cones-guide',
  title: 'Weighted Traffic Cones: Base Weight Chart, Wind Ratings, and What to Buy',
  excerpt:
    'Whether a traffic cone stays upright in wind depends a lot on the base. Standard 28-inch cones come in 7, 10, and 12 lb weights, and the right pick varies by where you deploy them.',
  metaDescription:
    'Weighted traffic cones explained: 7/10/12/15 lb weights, what helps in wind, what the MUTCD does and does not say, and how to choose by site.',
  primaryKeyword: 'weighted traffic cones',
  secondaryKeywords: [
    'heavy duty traffic cones',
    'weighted base cones',
    'wind resistant cones',
    'heavy traffic cones',
    'weighted safety cones',
    'cone with weighted base',
  ],
  targetVolume: 500,
  datePublished: '2026-05-16',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/weighted-traffic-cones-guide.webp',
  heroAlt: 'Red and yellow cone on a wide heavy base at night',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A "weighted traffic cone" is a standard MUTCD cone with extra mass molded or bolted into the base — typically 7, 10, 12, or 15 lb total cone weight, vs the 3–5 lb of an unweighted cone. ',
      h('strong', null, 'More weight, set low and wide, helps a cone stay put in wind and truck wash.'),
      ' The MUTCD sets no weight for cones, so the choice is practical, not a rule. This guide walks through what to buy by site, and how to add weight to cones you already own.',
    ),

    h('p', null, 'To add weight to cones you already own, see the ', h('a', { href: '/products/traffic-cone-weight-ring' }, '7 lb cone weight ring'), '.'),

    h('h2', null, 'The base-weight chart'),
    h(
      'p',
      null,
      'Cone cone weights ladder predictably. Each step up doubles the practical use case:',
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
            { className: 'border-b' },
            h('th', { className: 'text-left p-2' }, 'Total cone weight'),
            h('th', { className: 'text-left p-2' }, 'Cone weight'),
            h('th', { className: 'text-left p-2' }, 'Wind exposure*'),
            h('th', { className: 'text-left p-2' }, 'Use case'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, '3 lb (unweighted)'),
            h('td', { className: 'p-2' }, '~0 lb add'),
            h('td', { className: 'p-2' }, 'Indoor or sheltered'),
            h('td', { className: 'p-2' }, 'Indoor, parking lot, indoor warehouse'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, '7 lb'),
            h('td', { className: 'p-2' }, '~4 lb add'),
            h('td', { className: 'p-2' }, 'Light'),
            h('td', { className: 'p-2' }, 'Low-speed streets, residential closure'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, '10 lb'),
            h('td', { className: 'p-2' }, '~7 lb add'),
            h('td', { className: 'p-2' }, 'Moderate'),
            h('td', { className: 'p-2' }, 'Collector roads, paving, contractor default'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, '12 lb'),
            h('td', { className: 'p-2' }, '~9 lb add'),
            h('td', { className: 'p-2' }, 'Windy'),
            h('td', { className: 'p-2' }, 'Arterials, state routes, highway shoulders'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, '15 lb'),
            h('td', { className: 'p-2' }, '~12 lb add'),
            h('td', { className: 'p-2' }, 'Very windy'),
            h('td', { className: 'p-2' }, 'Interstate work zones, bridge decks'),
          ),
        ),
      ),
    ),
    h(
      'p',
      { className: 'text-xs' },
      '*These are practical guides, not ratings. How much wind a cone takes depends on its height, profile, base width, and the surface under it. Test a cone on site and add ballast if it moves.',
    ),

    h('h2', null, 'When weight matters more than you would think'),
    h(
      'p',
      null,
      'Two situations often call for extra weight:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Truck-passing turbulence: '),
        'a large truck passing close to a cone pushes a burst of air at it. Light cones can tip or creep out of line, which is a common reason contractors move up from 7 lb to 10 lb or more.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Storm work: '),
        'crews working in sustained high wind (winter storms, coastal work) often use 12–15 lb cones, sandbags, or drums.',
      ),
    ),

    h('h2', null, 'How extra weight gets into the cone'),
    h(
      'p',
      null,
      'There are four mechanisms:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Thicker PVC base molding '),
        '— the cone is molded with more PVC in the base ring. Adds 2–4 lb. Used for 7 lb cones. Visible as a "fat ring" at the bottom of the cone.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Inserted rubber base '),
        '— a separate rubber slab is bonded into the cone base during molding. Adds 5–8 lb. The standard for 10 lb cones. The cone and base are one inseparable unit.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Steel-plate ballast '),
        '— a steel disc bolted to the base interior. Adds 6–10 lb. Used for 12 and 15 lb cones. The cone can be replaced separately from the ballast, which is why fleet contractors prefer this design.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Detachable weighted ring '),
        '— a separate rubber or steel ring slides onto the cone base. Adds 3–8 lb. Lets you turn a 3 lb cone into a 10 lb cone. Best for crews that already own light cones.',
      ),
    ),

    h('h2', null, 'Adding weight to cones you already own'),
    h(
      'p',
      null,
      'If you have a stack of 3 lb or 5 lb cones and want to upgrade them rather than rebuy, there are three options:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Stack-on rubber rings: '),
        'add ~5 lb per ring. Slide onto the base from the bottom. Two rings stacks a 5 lb cone to 15 lb total. Pros: modular. Cons: ring can slide off in transport — secure with a 2-inch hose clamp or zip ties.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Sandbags: '),
        'wrap one sandbag around the base of each cone. Standard fill weight is 25 lb per bag — overkill, but you can underfill. Cons: ugly; tarp filled bags do not stack cleanly on a truck; sand creates a mess.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Cone weights (commercial): '),
        'purpose-made steel or rubber discs with a center hole that slides over the cone tip and rests on the base. Cleaner than sandbags, more secure than slip-on rings.',
      ),
    ),
    h(
      'p',
      null,
      'If you have more than 50 cones to upgrade, stack-on is the right call. Under 50 cones, replacement is typically faster than upgrading.',
    ),

    h('h2', null, 'MUTCD compliance — what the standard says'),
    h(
      'p',
      null,
      'MUTCD Section 6K.03 sets cone height, color, and night visibility. It does not name a cone weight. The goal is a cone that stays where you put it. A common rule of thumb, as practical advice only:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Low-speed streets: 7 lb cones'),
      h('li', null, '35–45 mph: 10 lb cones'),
      h('li', null, '45–55 mph: 12 lb cones or drums'),
      h('li', null, 'Above 55 mph: 15 lb cones or drums'),
    ),
    h(
      'p',
      null,
      'A cone that blows into the travel lane is a hazard and an inspection problem, even though no specific weight number appears in the MUTCD.',
    ),

    h('h2', null, 'What to buy — three contractor profiles'),
    h(
      'h3',
      null,
      'Profile A: residential / municipal work (≤ 35 mph)',
    ),
    h(
      'ul',
      null,
      h('li', null, '50× 28" cones, about 7 lb total'),
      h('li', null, 'Optional: 8× 36" cones for use as taper-head devices on collector streets'),
    ),
    h(
      'h3',
      null,
      'Profile B: contractor general use (35–45 mph)',
    ),
    h(
      'ul',
      null,
      h('li', null, '60× 28" cones, about 10 lb total'),
      h('li', null, '20× 36" cones, about 12 lb total (taper-head, advance warning)'),
    ),
    h(
      'h3',
      null,
      'Profile C: state-route and arterial work (45–55 mph)',
    ),
    h(
      'ul',
      null,
      h('li', null, '80× 36" cones, about 12 lb total'),
      h('li', null, '20× 36" cones, about 15 lb total (highest-speed positions)'),
      h('li', null, 'Channelizing drums substitute for cones on closures > 1 day'),
    ),

    h('h2', null, 'Common buying mistakes'),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Buying 18" cones for 45 mph work: '),
        'MUTCD Section 6K.03 sets 28" as the minimum height on high-speed roads and for all night work. More weight on an 18" cone does not fix the size problem.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Assuming all 10 lb cones are equal: '),
        'a 10 lb cone with a low, wide rubber base has more wind resistance than a 10 lb cone with a small steel weight stuck under the tip. Center of mass matters; "10 lb" alone is not enough.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Skipping cones-on-drums upgrade: '),
        'channelizing drums (at least 36" tall and 18" wide, with a larger footprint than a cone) are more stable than cones on fast roads. Consider them before upgrading the entire cone fleet to 15 lb.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Forgetting transport weight: '),
        'a stack of 30× 12 lb cones is 360 lb in the truck. Crews underestimate this; the weight savings matter when stacking 100+ cones for a big closure.',
      ),
    ),

  ),
  faqs: [
    {
      q: 'How much should a traffic cone weigh?',
      a: 'As a rule of thumb: 7 lb for residential streets, 10 lb for collector streets at 35–45 mph, 12 lb for arterials at 45–55 mph, and 15 lb (or drums) above that. The MUTCD does not set a cone weight, so adjust for wind and check the project spec.',
    },
    {
      q: 'Can I add weight to lightweight cones I already own?',
      a: 'Yes — three options. Stack-on rubber rings add 5 lb each. Sandbags wrap around the base. Commercial cone weights are purpose-made steel/rubber discs. For more than 50 cones, ring upgrades are the right call; under 50, just buying weighted cones is usually faster.',
    },
    {
      q: 'Do heavier cones last longer?',
      a: 'Generally, yes — heavier cones have thicker PVC walls and reinforced bases that resist truck strikes, freeze cycles, and UV degradation. How long either lasts depends on sun, storage and how often it is hit.',
    },
    {
      q: 'Are weighted traffic cones MUTCD-compliant?',
      a: 'Weight is not a MUTCD compliance issue. Section 6K.03 covers height, a predominantly orange color, and the reflective bands or lighting for night use. Adding cone weight to a compliant cone keeps it compliant. Adding weight to a cone that is too short or the wrong color does not fix the underlying issue.',
    },
    {
      q: 'How do channelizing drums compare to weighted cones?',
      a: 'Drums are at least 36" tall and 18" wide and take ballast at the base, so they have a larger footprint than even a 15 lb cone. For fast roads or multi-day closures, many crews prefer drums. Cones are faster to deploy and stack tighter for transport; drums win on stability and visibility.',
    },
    {
      q: 'Why do some 10 lb cones tip and others stay up in the same wind?',
      a: 'Center of mass. A 10 lb cone with a low, wide rubber base (most weight at floor level, weight spread over a 12-inch footprint) is far more stable than a 10 lb cone with a small steel slug bolted high inside the cone body. When comparing 10 lb cones, ask for the base diameter and the weight distribution — they matter more than the total.',
    },
    {
      q: 'What is the heaviest traffic cone I can buy?',
      a: '15 lb is about the practical ceiling for 36" cones. Above that, most crews switch to channelizing drums, which take ballast at the base, or add sandbags.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Accessories & Hardware', path: '/traffic-safety-supplies' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
    { label: 'Barricades & Barriers', path: '/barricades' },
  ],
  relatedArticles: [
    '36-inch-traffic-cones-guide',
    '28-inch-traffic-cones-guide',
    'highway-cones-guide',
  ],
}
