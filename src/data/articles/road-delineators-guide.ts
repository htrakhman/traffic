import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "road delineators" (~500/mo, High comp, $14.94 bid).
 * FAQ-heavy AEO structure: short body, deep FAQ block tuned for AI answer engines.
 */
export const articleRoadDelineatorsGuide: Article = {
  slug: 'road-delineators-guide',
  title: 'Road Delineators: What They Are, MUTCD Requirements, and What to Buy',
  excerpt:
    'Road delineators are the slim, reflective posts that line the edge of a roadway, marking the travel path through curves, narrow shoulders, and active work zones. They are not channelizers, not barricades, and not bollards — a different MUTCD device with a specific role.',
  metaDescription:
    'Road delineators explained: what the MUTCD says, post types (flexible, rigid, surface-mount), reflective colors, and what to buy for contractor and municipal work.',
  primaryKeyword: 'road delineators',
  secondaryKeywords: [
    'flexible road delineators',
    'highway delineators',
    'delineator posts',
    'reflective delineators',
    'roadway delineators',
    'mutcd delineators',
  ],
  targetVolume: 500,
  datePublished: '2026-05-17',
  readMinutes: 6,
  heroImage: '/photos/blog/road-delineators-guide.webp',
  heroAlt: 'Yellow delineator posts with reflective bands separating a road from a path',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A road delineator is a slim vertical post — typically 36 to 48 inches tall, 2 to 4 inches in diameter — placed at the edge of a roadway and topped with retroreflective sheeting to mark the travel path. ',
      h('strong', null, 'They are not channelizers (which redirect traffic), not barricades (which block it), and not bollards (which physically stop vehicles). The MUTCD treats them as a separate device class.'),
      ' This guide covers the spec, the post types, where they go, and what contractors and municipalities should buy.',
    ),

    h('h2', null, 'The MUTCD definition'),
    h(
      'p',
      null,
      'The MUTCD describes delineators as retroreflective devices mounted in a series along the side of the road to show its alignment. Three properties matter:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Color of reflective element '), 'matches the edge line beside it. White is used on the right side of the road. Yellow is used where the adjacent edge line is yellow.'),
      h('li', null, h('strong', null, 'Mounting height '), 'is commonly about 4 ft above the roadway to the center of the reflective unit. Check the plan.'),
      h('li', null, h('strong', null, 'Spacing '), 'is wider on straight sections and tighter through curves. Take the numbers from the plan or the road agency\'s standard.'),
    ),
    h(
      'p',
      null,
      'Delineators are guidance devices, not warning devices. They do not require flashing lights, do not need to be daylight visible at any specific distance, and do not substitute for any active warning device on a work zone.',
    ),

    h('h2', null, 'Post types — three categories'),
    h(
      'p',
      null,
      'Manufacturers sell three structurally distinct delineator post designs:',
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
          h('tr', { className: 'border-b' },
            h('th', { className: 'text-left p-2' }, 'Type'),
            h('th', { className: 'text-left p-2' }, 'Material'),
            h('th', { className: 'text-left p-2' }, 'Behavior on impact'),
            h('th', { className: 'text-left p-2' }, 'Typical use'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Flexible'),
            h('td', { className: 'p-2' }, 'Polyurethane / TPU'),
            h('td', { className: 'p-2' }, 'Bends, returns upright'),
            h('td', { className: 'p-2' }, 'Permanent shoulder, lane separators'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Semi-rigid'),
            h('td', { className: 'p-2' }, 'HDPE composite'),
            h('td', { className: 'p-2' }, 'Bends to 90°, returns slowly'),
            h('td', { className: 'p-2' }, 'Work zones, curves'),
          ),
          h('tr', { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Rigid'),
            h('td', { className: 'p-2' }, 'Steel, aluminum, fiberglass'),
            h('td', { className: 'p-2' }, 'Bent permanently or replaced'),
            h('td', { className: 'p-2' }, 'Decorative, fixed installations'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Modern roadway practice strongly favors flexible delineator posts — they survive being struck by snowplows, passenger cars, and string-trimmers without replacement.',
    ),

    h('h2', null, 'How road delineators differ from channelizers, barricades, and bollards'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Channelizers (cones, drums, tubular markers) '), '— actively redirect traffic. Larger, more visible, often used in series with arrow board guidance.'),
      h('li', null, h('strong', null, 'Barricades (Type 1/2/3) '), '— block or close part of a road. Horizontal rails on stable bases.'),
      h('li', null, h('strong', null, 'Bollards '), '— physical protection. Steel posts set in concrete; designed to stop a vehicle.'),
      h('li', null, h('strong', null, 'Delineators '), '— passive guidance. Mark the path of the road; do not redirect, block, or physically stop.'),
    ),

    h('h2', null, 'Mounting and installation'),
    h(
      'p',
      null,
      'Four mounting methods cover almost all installations:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Drive-in ground anchor '), '— steel base driven 12–18 inches into soil. Standard for shoulder and median work. Post slides into the anchor and locks with a pin.'),
      h('li', null, h('strong', null, 'Surface-mount with adhesive '), '— round PE base bonded to asphalt or concrete with epoxy or urethane adhesive. Used on parking-lot lane separators and curb extensions.'),
      h('li', null, h('strong', null, 'Bolt-down base '), '— steel or PE base anchored with 3/8-inch concrete screws. More secure than adhesive; visible bolts.'),
      h('li', null, h('strong', null, 'Portable weighted base '), '— rubber or steel disc with the post slip-fitted. Used for short-duration work zone placement. Easily knocked over but easy to redeploy.'),
    ),

    h('h2', null, 'What to buy — three use profiles'),
    h(
      'h3',
      null,
      'Profile A: municipal road maintenance crew',
    ),
    h(
      'ul',
      null,
      h('li', null, '50× flexible TPU delineators, 42" tall, drive-in anchor'),
      h('li', null, 'White reflectors for the right edge, yellow where the adjacent edge line is yellow'),
    ),
    h(
      'h3',
      null,
      'Profile B: paving / striping contractor',
    ),
    h(
      'ul',
      null,
      h('li', null, '40× flexible TPU delineators, surface-mount adhesive base'),
      h('li', null, '10× portable weighted-base versions for short-term work'),
    ),
    h(
      'h3',
      null,
      'Profile C: utility / construction work zone',
    ),
    h(
      'ul',
      null,
      h('li', null, '24× semi-rigid HDPE delineators with portable rubber bases'),
      h('li', null, 'Used to mark long shoulder closures and curve approaches between barricade arrays'),
    ),

    h('h2', null, 'Common mistakes'),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Using delineators as channelizers: '),
        'a slim 3-inch post does not redirect a vehicle. For active channelizing, use cones, drums, or tubular markers per MUTCD Chapter 6K.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Wrong reflective color: '),
        'the reflector should match the edge line beside it: white on the right side, yellow where the adjacent edge line is yellow. Mixed colors confuse drivers.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Wrong spacing: '),
        'one spacing does not fit the whole road. Posts sit farther apart on straight sections and closer together through curves, so follow the plan instead of using one number everywhere.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Using rigid posts in plow zones: '),
        'a snowplow snaps a rigid post on first contact. Flexible TPU survives 50+ plow strikes and bounces back. Replacement cost across one winter swallows the upfront savings.',
      ),
    ),

    h(
      'p',
      null,
      'Related reading: ',
      h('a', { href: '/blog/traffic-delineators-guide' }, 'traffic delineators guide'),
      ', ',
      h('a', { href: '/blog/delineator-cones-guide' }, 'delineator cones'),
      ', and ',
      h('a', { href: '/blog/channelizer-cones-guide' }, 'channelizer cones'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'What are road delineators used for?',
      a: 'Road delineators mark the edge alignment of a roadway, guiding drivers through curves, narrow shoulders, ramp transitions, and work zones. They are passive guidance devices, not active channelizers or barriers.',
    },
    {
      q: 'What is the difference between a delineator and a channelizer?',
      a: 'A delineator marks the edge of the roadway for passive guidance: slim post, reflective face, about 4 ft tall, widely spaced. A channelizer (cone, drum, tubular marker) actively guides traffic: wider, more visible, in a tight series along a taper or lane closure. The MUTCD treats them as separate device classes.',
    },
    {
      q: 'How far apart should road delineators be placed?',
      a: 'It depends on the road. Spacing is widest on straight sections and drops through curves, where it depends on the curve radius. Take the spacing from the plan or the road agency\'s standard.',
    },
    {
      q: 'What color should road delineators be?',
      a: 'The reflective unit matches the color of the edge line beside it. White goes on the right side of the road, and yellow goes where the adjacent edge line is yellow. Bidirectional units exist for medians and some lane-separator installations.',
    },
    {
      q: 'Are flexible road delineators MUTCD-compliant?',
      a: 'They can be. Flexibility itself is not the test. What matters is the reflective unit, its color, and where it is mounted. Check the project spec for the sheeting type and the approved post.',
    },
    {
      q: 'How long do flexible road delineators last?',
      a: 'Quality TPU delineators can last for years even with regular plow and vehicle strikes. The reflective sheeting is usually the limiting factor. Replacement often means re-sheeting the existing post rather than buying new posts.',
    },
    {
      q: 'Can I install road delineators myself or do I need a contractor?',
      a: 'Surface-mount and portable-base delineators install with hand tools — adhesive curing time is the gating factor. Drive-in ground anchor posts need a soft-soil shoulder or a hammer drill for paved surfaces. Public-road installations need a permit from the road owner (usually the state DOT for state routes and the municipality for local roads).',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
    { label: 'Accessories & Hardware', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'traffic-delineators-guide',
    'delineator-cones-guide',
    'channelizer-cones-guide',
  ],
}
