import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "black traffic cones" (500/mo, High comp, $10.23 bid).
 * Pillar/definitional structure: explains what black cones are, when they
 * are MUTCD-compliant (rare), and the legitimate non-roadway use cases.
 */
export const articleBlackTrafficConesGuide: Article = {
  slug: 'black-traffic-cones-guide',
  title: 'Black Traffic Cones: When They Are Legal, When They Are Not, and What to Buy Instead',
  excerpt:
    'Black traffic cones look sharp, but they do not meet the MUTCD color rule for a public road. Here is when black cones are appropriate, when they are not, and what color you need for road work.',
  metaDescription:
    'Black traffic cones are NOT MUTCD-compliant for public roadways. Here is the short list of legal use cases (film, valet, indoor) and what to buy for road work instead.',
  primaryKeyword: 'black traffic cones',
  secondaryKeywords: [
    'black cones',
    'black safety cones',
    'non-orange traffic cones',
    'matte black cones',
    'black parking cones',
    'decorative cones',
  ],
  targetVolume: 500,
  datePublished: '2026-05-10',
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/black-traffic-cones-guide.webp',
  heroAlt: 'Black and white photo of dark cones joined by striped bars on pavement',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Black traffic cones are sold widely online and look professional in photo shoots, valet operations, and event setups — but ',
      h('strong', null, 'they are not MUTCD-compliant for any public roadway in any U.S. state.'),
      ' If your job is on a road, the federal Manual on Uniform Traffic Control Devices calls for cones that are predominantly orange (Section 6K.03). Black cones are legitimate for a few specific non-roadway use cases, such as film sets, valet operations, indoor events, and parking control on private property. Below is the short list of when black cones are right, when they are not, and what to buy if you bought black thinking they would work on a job site.',
    ),

    h('h2', null, 'Why black cones fail on roadways'),
    h(
      'p',
      null,
      'The MUTCD is explicit: traffic cones used in temporary traffic control on roads must be predominantly orange. Drivers link orange with a work zone, and it stands out against asphalt, concrete, and grass. A black cone blends into dark pavement.',
    ),
    h(
      'p',
      null,
      'Some manufacturers sell "black-orange" hybrid cones with an orange body and black collar (or vice versa). Those are a different product, usually meant for valet aesthetics. The test is whether the cone is predominantly orange, and at night whether it has the white reflective bands.',
    ),

    h('h2', null, 'When black cones are appropriate'),
    h(
      'p',
      null,
      'Black cones are not illegal — they are just not legal for road work. There are several legitimate use cases where black cones make more sense than orange:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Film and TV production. '),
        'Productions use black cones to mark equipment positions, talent marks, and crew zones on set. Orange cones would show up in the shot. Black cones are the on-set standard.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Valet and high-end hospitality. '),
        'Hotels, restaurants, country clubs, and private event venues use black cones for aesthetics — they match the property branding and do not signal "construction zone" to arriving guests.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Indoor warehouse and distribution. '),
        'Inside warehouses, distribution centers, and manufacturing floors, contrast-against-asphalt is irrelevant. Many facilities standardize on black or other dark colors so cones do not get mistaken for emergency markers.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Private property parking enforcement. '),
        'On a fully private lot — apartment complex, gated community, private garage — there is no MUTCD jurisdiction. Some operators prefer black for branding consistency.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Sports and athletics. '),
        'Coaches and trainers buy black cones for drills because they show up clearly against grass and turf, do not get confused with safety equipment, and stack the same as standard cones.',
      ),
    ),

    h('h2', null, 'When black cones are wrong (and what to buy instead)'),
    h(
      'p',
      null,
      'If you are doing any of the following, use one of these instead of black:',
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
            h('th', { className: 'text-left p-2 border-b' }, 'Use case'),
            h('th', { className: 'text-left p-2 border-b' }, 'Buy this instead'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Lane closure on any public road'), h('td', { className: 'p-2' }, 'Fluorescent orange 28-inch with double reflective collar')),
          h('tr', null, h('td', { className: 'p-2' }, 'Night work at any speed'), h('td', { className: 'p-2' }, 'Orange cone, 28-inch or taller, with double reflective collar')),
          h('tr', null, h('td', { className: 'p-2' }, 'Utility job in the right-of-way'), h('td', { className: 'p-2' }, 'Orange 28-inch (18-inch meets the minimum for low-speed daytime work)')),
          h('tr', null, h('td', { className: 'p-2' }, 'Crash / incident response'), h('td', { className: 'p-2' }, 'Orange cone per the agency spec')),
          h('tr', null, h('td', { className: 'p-2' }, 'Parking lot on commercial property'), h('td', { className: 'p-2' }, 'Orange 18 or 28-inch (check the site or permit requirements)')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'See the ',
      h('a', { href: '/blog/orange-cones-explained' }, 'orange cones guide'),
      ' for the size-by-speed matrix and reflectivity grades used for road work.',
    ),

    h('h2', null, 'What about visibility — can a black cone with reflective stripes work?'),
    h(
      'p',
      null,
      'Reflective stripes help at night when headlights hit them, but they do little during the day. A black cone is hard to pick out against dark pavement in daylight, and it is still not predominantly orange, so stripes do not fix the color problem.',
    ),
    h(
      'p',
      null,
      'There is a narrow exception for ',
      h('strong', null, 'low-profile black bases'),
      ' attached to orange cone bodies. Some 36-inch highway cones ship with black or dark gray rubber bases — that is fine and normal because the base is not the visibility surface. The cone body must be orange.',
    ),

    h('h2', null, 'Sizes for black cones'),
    h(
      'p',
      null,
      'Black cones come in the same standard sizes as orange (12, 18, 28, and 36-inch), but the market is much smaller. Black PVC is a smaller production run, and the main buyers are in film and hospitality rather than road work.',
    ),

    h('h2', null, 'Care and durability'),
    h(
      'p',
      null,
      'Black cones do not fade the way fluorescent orange does. Sunlight breaks down fluorescent orange dye over time and the cone visibly pales. Black PVC shows little fading, though it gets hotter in direct sun and can soften on a hot day.',
    ),
    h(
      'p',
      null,
      'On the flip side, black cones show scuffs and dust more visibly, especially in high-traffic valet operations. A weekly wipe-down with a damp cloth keeps them presentable.',
    ),

    h('h2', null, 'What to buy if you need both'),
    h(
      'p',
      null,
      'A typical operator who runs both road work and a private property (event venue, hotel, or studio) carries two stocks:',
    ),
    h(
      'ul',
      null,
      h('li', null, '20–30 fluorescent orange 28-inch cones for any ROW or roadway job'),
      h('li', null, '10–20 black 18-inch or 28-inch cones for the private property / on-set work'),
      h('li', null, 'Storage racks labeled by color so the wrong color does not end up on a road job'),
    ),
    h(
      'p',
      null,
      'Orange sizes and channelizers are listed on the ',
      h('a', { href: '/traffic-cones-for-sale' }, 'traffic cones page'),
      '.',
    ),

    h('h2', null, 'What happens when an inspector finds the wrong color'),
    h(
      'p',
      null,
      'An inspector who finds black cones on a public road can stop the work, require compliant cones before it resumes, and note the deficiency on the project file. The fix is simple (swap the cones), but the lost time matters on a one-day job.',
    ),
    h(
      'p',
      null,
      'For the wider rules, see the ',
      h('a', { href: '/blog/uniform-traffic-control-devices-mutcd-guide' }, 'MUTCD work zone guide'),
      ' and the ',
      h('a', { href: '/blog/official-traffic-control-device-mutcd' }, 'official MUTCD device guide'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'Are black traffic cones legal?',
      a: 'Not for work zones on public roads. The MUTCD calls for cones that are predominantly orange. Black cones are legitimate for film sets, valet operations, indoor warehouse use, and parking control on private property, where the MUTCD does not apply.',
    },
    {
      q: 'Why do hotels and valets use black cones?',
      a: 'Aesthetics. Black cones do not signal "construction zone" the way orange cones do, and they match the branding of upscale hospitality properties. They are not visible enough for high-speed traffic, but valet zones run at walking speed, so visibility is not the primary concern.',
    },
    {
      q: 'Can a black cone with reflective stripes pass MUTCD?',
      a: 'No. The cone itself must be predominantly orange. Reflective stripes help at night but do nothing for the color rule.',
    },
    {
      q: 'Are black cones used by police or fire?',
      a: 'No. Traffic control at an incident on a public road follows the same color rule, so use predominantly orange cones and follow the agency spec. Black cones would be hard for arriving units and other drivers to see.',
    },
    {
      q: 'Do black cones fade in sunlight?',
      a: 'Less than orange. Fluorescent orange dye breaks down in sunlight; black PVC shows little visible fading. Black cones can soften from heat in direct summer sun, but they do not look paler the way faded orange cones do.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Custom Traffic Cones', path: '/traffic-cones-for-sale' },
    { label: 'Site Map Planner', path: '/tools/cone-taper-calculator' },
  ],
  relatedArticles: [
    'orange-cones-explained',
    'road-cones-vs-traffic-cones',
    'custom-traffic-cones-buying-guide',
  ],
}
