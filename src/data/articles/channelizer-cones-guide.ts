import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "channelizer cones" (500/mo, High comp, $17.94 bid).
 * "What is" definitional structure with FAQ block. Distinguishes channelizers
 * from standard cones, drums, and tubular markers in MUTCD terminology.
 */
export const articleChannelizerConesGuide: Article = {
  slug: 'channelizer-cones-guide',
  title: 'What Are Channelizer Cones? Tubular Markers, Drums, and the MUTCD Definitions',
  excerpt:
    'A "channelizer cone" is not always a cone. It is the MUTCD category that includes traffic cones, tubular markers, vertical panels, and drums — all the devices that channel traffic without barricading it. Here is how the categories differ and what to actually buy.',
  metaDescription:
    'Channelizer cones is an MUTCD umbrella term for cones, tubular markers, drums, and vertical panels. Here is how they differ and which to buy for which job.',
  primaryKeyword: 'channelizer cones',
  secondaryKeywords: [
    'channelizing devices',
    'tubular markers',
    'traffic drums',
    'vertical panels',
    'channelizer cone vs cone',
    'mutcd channelizer',
  ],
  targetVolume: 500,
  datePublished: '2026-05-10',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/channelizer-cones-guide.webp',
  heroAlt: 'Rows of yellow cones marking lanes on an open paved area',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A "channelizer cone" is the everyday term for any of the devices the MUTCD calls ',
      h('strong', null, 'channelizing devices'),
      ' — the bright orange (or pink) markers that route traffic around or through a work zone without forming a hard barrier. ',
      h('strong', null, 'The category includes four products: traffic cones, tubular markers, drums (sometimes called barrels), and vertical panels.'),
      ' Each is the right answer for a different combination of speed, duration, and visibility need. Below is the plain-English definition of each, and how to pick the right one without ordering the wrong gear.',
    ),

    h('h2', null, 'The MUTCD definition (and why the term is fuzzy)'),
    h(
      'p',
      null,
      'Part 6 of the MUTCD groups channelizing devices into a single chapter because they share a function: warn drivers and shift them away from a hazard, but allow a vehicle to physically pass through if needed. They are not designed to stop a vehicle the way a barrier or barricade is. The "cone" in "channelizer cone" is shorthand — many of the devices in the category are not technically cones.',
    ),
    h(
      'p',
      null,
      'In retail catalogs, "channelizer" by itself sometimes means just the tall tubular marker (the 28-to-42-inch skinny marker with a flexible base). In contractor speech, "channelizer cones" usually means the whole family. Both usages are common; context decides.',
    ),

    h('h2', null, 'The four channelizing devices, side by side'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Device'),
            h('th', { className: 'text-left p-2 border-b' }, 'Typical height'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best for'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Traffic cone'), h('td', { className: 'p-2' }, '18, 28, or 36 in'), h('td', { className: 'p-2' }, 'Short-duration daily work, mobile crews')),
          h('tr', null, h('td', { className: 'p-2' }, 'Tubular marker'), h('td', { className: 'p-2' }, '28 or 42 in'), h('td', { className: 'p-2' }, 'Lane-line delineation, narrow gaps')),
          h('tr', null, h('td', { className: 'p-2' }, 'Drum (barrel)'), h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, 'Long-duration, freeway-speed, nighttime')),
          h('tr', null, h('td', { className: 'p-2' }, 'Vertical panel'), h('td', { className: 'p-2' }, '24 or 36 in tall, narrow'), h('td', { className: 'p-2' }, 'Tight spaces, sidewalk closures, lane shifts on narrow roads')),
        ),
      ),
    ),

    h('h2', null, 'Traffic cones — the default channelizer'),
    h(
      'p',
      null,
      'When a contractor says "give me 30 cones for the lane closure," they almost always mean fluorescent orange traffic cones — 28-inch cones of about 7 lb, or 36-inch when they want more visibility at night or at higher speeds. Cones are the most flexible channelizer: they stack on a truck, deploy in seconds, and a crew can recover them just as fast. The downside is wind sensitivity — even a 36-inch cone weighing about 10 lb will roll on a windy bridge deck.',
    ),
    h(
      'p',
      null,
      'For the size-by-speed and reflectivity rules, see the ',
      h('a', { href: '/blog/road-cones-vs-traffic-cones' }, 'road cones vs traffic cones guide'),
      '.',
    ),

    h('h2', null, 'Tubular markers — when you need a slim profile'),
    h(
      'p',
      null,
      'Tubular markers (sometimes called "channelizer posts" or just "channelizers") are the tall, skinny orange markers, usually 28 or 42 inches, with a flat or square base and reflective collars. They are mostly used for two things: marking the centerline through a temporary lane shift, and replacing cones in a setup where the visible marker needs to be more vertical (like along a lane-divider in a narrow construction zone).',
    ),
    h(
      'p',
      null,
      'They handle being run over better than a standard cone — most tubular markers are designed to flex flat on impact and pop back up. That makes them the right choice for a high-traffic urban work zone where cones get knocked over a dozen times per shift.',
    ),

    h('h2', null, 'Drums — long-duration, high-speed work'),
    h(
      'p',
      null,
      'Drums (sometimes called "barrels" — same product) are 36-inch high, roughly 18 inches in diameter, with at least two orange and two white stripes. Some agencies and project specs call for drums in place of cones on high-speed tapers or long closures. Drums weigh about 30–50 lb with the base (with a tire base or sand bag), so they hold up better in wind, and the larger surface area carries more retroreflective sheeting.',
    ),
    h(
      'p',
      null,
      'The downside: drums take a lot more truck space. A pickup that hauls 60 cones hauls maybe 12 drums. Plan logistics accordingly.',
    ),

    h('h2', null, 'Vertical panels — for tight spaces'),
    h(
      'p',
      null,
      'Vertical panels are flat, narrow rectangles (typically 8 or 12 inches wide, 24 or 36 inches tall) with diagonal orange-and-white stripes. They are the right choice when there is not enough room for a cone or drum — sidewalk closures, narrow shoulder work, lane shifts on a curb-tight road. They take very little ground footprint and are visually distinct from cones, which signals "different kind of work zone" to drivers.',
    ),
    h(
      'p',
      null,
      'If you mix vertical panels with cones or drums, check the spacing the TCP gives for each device.',
    ),

    h('h2', null, 'How to pick the right channelizer for the job'),
    h('h3', null, 'Daytime, short duration, low speed'),
    h(
      'p',
      null,
      'Traffic cones, 28-inch, are the common default. The MUTCD minimum by day on low-speed roads is 18 inches. For most lane closures, utility jobs, and tree work, cones are the right answer.',
    ),
    h('h3', null, 'Nighttime or 45 mph and up'),
    h(
      'p',
      null,
      'Cones at least 28 inches tall, retroreflective or lighted at night, or drums. Many crews choose 36-inch cones here for visibility, and drums for closures that run across shifts.',
    ),
    h('h3', null, 'Freeway tapers'),
    h(
      'p',
      null,
      'Drums are a common choice because they are larger and harder to knock over. The MUTCD also allows cones at least 28 inches tall. Check the project spec, since some agencies call for drums.',
    ),
    h('h3', null, 'Curb-tight or narrow sidewalk'),
    h(
      'p',
      null,
      'Vertical panels. Less footprint than a drum, more presence than a cone.',
    ),
    h('h3', null, 'Long lane shift on urban arterials'),
    h(
      'p',
      null,
      'Tubular markers. They flex when struck (cones get knocked away), and the slim vertical profile reads cleanly from a long sight distance.',
    ),

    h('h2', null, 'Spacing: the guidance that catches contractors'),
    h(
      'p',
      null,
      'MUTCD spacing guidance (Section 6K.01, 11th edition) depends on speed and on where the device sits:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Tapers: '), 'spacing in feet should be no more than the speed limit in mph. 35 mph = 35 ft or closer. (For details, the ',
        h('a', { href: '/blog/mutcd-taper-length-formula' }, 'taper length formula guide'), ' walks the math.)'),
      h('li', null, h('strong', null, 'Tangent (the long parallel section after a taper): '), 'spacing in feet should be no more than 2× the speed limit in mph. 35 mph = 70 ft or closer.'),
      h('li', null, h('strong', null, 'Activity area perimeter: '), 'many crews close the spacing up near the work. Follow the TCP.'),
    ),
    h(
      'p',
      null,
      'The same guidance covers cones, drums, and barricades. If you switch from cones to drums in the middle of a closure, the maximum spacing does not change.',
    ),

    h('h2', null, 'How many channelizers do you need?'),
    h(
      'p',
      null,
      'For a single-lane closure on a 40 mph road, the working number is about 25–30 channelizers (cones or a mix). For a freeway taper on a 65 mph highway, plan on 50–80 drums for the closure plus the buffer and activity area. The ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'cone-count guide'),
      ' walks the count step by step, and the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'Site Map Planner'),
      ' estimates device count and spacing for any lane-closure layout you draw.',
    ),

    h('h2', null, 'What to buy for a starter contractor kit'),
    h(
      'ul',
      null,
      h('li', null, '20–30× 28-inch traffic cones, rubber base, about 7 lb total, 6 in and 4 in white reflective bands'),
      h('li', null, '6–10× 36-inch traffic cones weighing about 10 lb for nighttime and faster roads'),
      h('li', null, '12–24× 36-inch drums (after first DOT job — they are an investment)'),
      h('li', null, '6× vertical panels for sidewalk and curb-tight work'),
      h('li', null, '12× tubular markers for urban lane shifts'),
    ),
  ),
  faqs: [
    {
      q: 'What is the difference between a channelizer and a traffic cone?',
      a: 'In MUTCD terms, traffic cones are one type of channelizing device. The umbrella category — "channelizers" — also includes tubular markers, drums (barrels), and vertical panels. In retail use, "channelizer cone" usually means the whole family; "channelizer" alone sometimes specifically means the tall tubular marker.',
    },
    {
      q: 'Can I use cones instead of drums on a freeway closure?',
      a: 'The MUTCD allows it if the cones are at least 28 inches tall, and retroreflective or lighted at night. Some agencies and project specs call for drums on high-speed tapers because they are larger and harder to knock over. Check the project TCP before you choose.',
    },
    {
      q: 'Are vertical panels the same as Type I barricades?',
      a: 'No. Vertical panels are channelizing devices (route traffic but allow passage). Type I barricades are warning devices, typically used at temporary closure ends or shoulder closures. Type I barricades are wider and have a different stripe pattern. See the barricade-types guide for the full distinction.',
    },
    {
      q: 'Do tubular markers count as cones for MUTCD spacing?',
      a: 'The usual working rule is the same: spacing in feet no more than the speed limit in mph on a taper, and no more than twice that on a tangent. The MUTCD states this for cones, drums, and barricades. If the TCP gives a different spacing for tubular markers, follow the TCP.',
    },
    {
      q: 'When should I use drums instead of cones?',
      a: 'Use drums for long-duration, freeway-speed, and nighttime work. They are larger, have heavier ballast bases, carry more retroreflective sheeting, and are designed for multi-shift outdoor use. They last longer than cones in heavy use. Some project specs require them on freeway closures, but the MUTCD does not rule out cones.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Traffic Drums', path: '/traffic-cones-for-sale' },
    { label: 'Site Map Planner', path: '/tools/cone-taper-calculator' },
    { label: 'Get a Quote', path: '/contact' },
  ],
  relatedArticles: [
    'road-cones-vs-traffic-cones',
    'traffic-delineators-guide',
    'mutcd-taper-length-formula',
  ],
}
