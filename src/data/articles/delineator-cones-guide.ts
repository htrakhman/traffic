import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "delineator cones" (~500/mo, High comp, $20.24 bid).
 * Decision-tree structure: walks the buyer through which device they
 * actually need — a delineator cone vs. a tubular delineator vs. a
 * channelizer drum — based on the job they describe in the search.
 */
export const articleDelineatorConesGuide: Article = {
  slug: 'delineator-cones-guide',
  title: 'Delineator Cones: What They Are, When to Use Them, and What to Buy Instead (2026)',
  excerpt:
    'A "delineator cone" is the awkward middle child of work-zone hardware — taller and skinnier than a traffic cone, shorter and lighter than a drum. Most jobs that search for one actually want a tubular delineator or a channelizer cone. Here is how to tell which.',
  metaDescription:
    'Delineator cones explained — how they differ from tubular delineators, channelizer cones, and traffic drums. Pick the right device with this decision tree.',
  primaryKeyword: 'delineator cones',
  secondaryKeywords: [
    'road delineators',
    'flexible traffic delineators',
    'pylon cone',
    'channelizer cones',
    'cone barriers',
    'barrier cones',
  ],
  targetVolume: 500,
  datePublished: '2026-05-12',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/delineator-cones-guide.webp',
  heroAlt: 'Red and white striped delineator post on a weighted base',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A "delineator cone" usually means one of three things, and the difference matters because each one does a different job. ',
      h('strong', null, 'Short answer:'),
      ' if you need to channelize traffic in a daytime work zone for a few hours, you probably want a 28" or 36" traffic cone. If you need a permanent edge marker on a curve or a parking-lot lane, you want a tubular delineator on a flexible base. If you need a long-term work-zone marker that survives wind and bumper kisses, you want a 42" channelizer drum. The decision tree below walks through the choice.',
    ),

    h('h2', null, 'What "delineator cone" actually means'),
    h(
      'p',
      null,
      'The phrase shows up in three different vocabularies and the searcher rarely says which one they\'re in:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Channelizer cone (DOT vocabulary).'), ' A 36"–42" tall, narrow, flexible-plastic device with reflective sheeting, mounted on a square or round rubber base. The MUTCD covers channelizing devices in Chapter 6K. They are what most contractors mean when they say "delineator cone."'),
      h('li', null, h('strong', null, 'Tubular delineator (engineer vocabulary).'), ' A 28"–48" thin orange or white tube on a 7–10 lb base, used for permanent or semi-permanent edge marking — gore points, parking-lot striping, slow-curve warnings. Slimmer than a channelizer, less impact-tolerant.'),
      h('li', null, h('strong', null, 'Traffic cone (catalog vocabulary).'), ' Some retailers list standard 28" or 36" traffic cones as "delineator cones" because they delineate a path. They are not the same product as the two above and you should not buy them for permanent installation.'),
    ),
    h(
      'p',
      null,
      'If a spec sheet, a state DOT plan, or an inspector asked for "delineators," they almost certainly mean tubular delineators or channelizer drums — not the rubber-base cones in your truck. Match the language before you order.',
    ),

    h('h2', null, 'Decision tree — pick by the job, not the word'),
    h(
      'p',
      null,
      'Walk through these questions in order. The first "yes" is your answer.',
    ),

    h('h3', null, '1. Is the device staying in place for more than 2 weeks?'),
    h(
      'p',
      null,
      'Yes → You need a ',
      h('strong', null, 'tubular delineator'),
      ' (semi-permanent) or a ',
      h('strong', null, '42" channelizer drum'),
      ' (long-term work zone). Standard rubber-base traffic cones get walked off, knocked into ditches, and faded by UV in under a month. If the device needs to outlast the weather, it has to be designed for it.',
    ),

    h('h3', null, '2. Is posted traffic moving past it at 45+ mph?'),
    h(
      'p',
      null,
      'Yes → You need a ',
      h('strong', null, 'channelizing device at least 28" tall'),
      '. MUTCD Section 6K.03 sets 28" as the minimum cone height on high-speed roads. It does not require 36" cones at any speed, but many crews choose a 36" channelizer cone or a drum there because it is easier to see, and some project specs ask for it.',
    ),

    h('h3', null, '3. Is the work happening at night?'),
    h(
      'p',
      null,
      'Yes → Use a device at least 28" tall that is retroreflective or lighted. ',
      h('strong', null, 'Two white reflective bands'),
      ' (a 6" band near the top and a 4" band about 2" below it) is the MUTCD pattern for 28" to 36" cones at night. Standard daytime cones often do not have them. Verify before deployment.',
    ),

    h('h3', null, '4. Is the device on a curve, gore, or parking lot edge?'),
    h(
      'p',
      null,
      'Yes → ',
      h('strong', null, 'Tubular delineators on flexible bases'),
      ' are the right fit. They flex when bumped, return upright, and are skinny enough not to obstruct sight lines. A traffic cone in this position becomes a windshield missile the first time someone clips it.',
    ),

    h('h3', null, '5. Is this just a daytime closure, today, for a couple hours?'),
    h(
      'p',
      null,
      'Yes → A standard ',
      h('strong', null, '28" traffic cone'),
      ' is fine and is what most contractors keep on the truck. No need to overspend on channelizer drums for short work.',
    ),

    h('h2', null, 'Side-by-side: cones, channelizers, drums, tubular delineators'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Height'),
            h('th', { className: 'text-left p-2 border-b' }, 'Weight'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best use'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '28" traffic cone'),
            h('td', { className: 'p-2' }, '28 in'),
            h('td', { className: 'p-2' }, '7–10 lb'),
            h('td', { className: 'p-2' }, 'Closures at any speed; night use with two bands'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '36" channelizer cone'),
            h('td', { className: 'p-2' }, '36 in'),
            h('td', { className: 'p-2' }, '10–12 lb'),
            h('td', { className: 'p-2' }, 'Where the project spec asks for a taller cone'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Tubular delineator'),
            h('td', { className: 'p-2' }, '28–48 in'),
            h('td', { className: 'p-2' }, '4–10 lb'),
            h('td', { className: 'p-2' }, 'Edges, curves, parking lots'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '42" channelizer drum'),
            h('td', { className: 'p-2' }, '42 in'),
            h('td', { className: 'p-2' }, '25–40 lb (base)'),
            h('td', { className: 'p-2' }, 'Long-term work zones, freeways'),
          ),
        ),
      ),
    ),

    h('h2', null, 'Reflective grade: the spec that gets skipped'),
    h(
      'p',
      null,
      'The white collars on a delineator cone are not all the same. Three sheeting grades show up in catalogs:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Engineer Grade (Type I).'), ' The lowest grade. Fine for parking lots and private property; many road project specs do not accept it.'),
      h('li', null, h('strong', null, 'High-Intensity Prismatic (Type IV).'), ' Brighter than Engineer Grade and common in road specs. The MUTCD does not name an ASTM type for cones, so check the project spec.'),
      h('li', null, h('strong', null, 'Diamond Grade (Type IX or XI).'), ' The brightest of the three. Some project specs ask for it on freeway work.'),
    ),
    h(
      'p',
      null,
      'A "delineator cone" with no sheeting type printed on the spec sheet is almost always Engineer Grade. Ask before you commit to a case quantity.',
    ),

    h('h2', null, 'Spacing — how many you need'),
    h(
      'p',
      null,
      'MUTCD Section 6K.01 gives the spacing guidance: in feet, no more than the speed limit in mph in a taper, and no more than twice the speed limit along a tangent. A 35 mph zone works out to up to 35 ft in the taper and up to 70 ft on the tangent. A 55 mph zone works out to up to 55 ft and 110 ft. You can always run them closer, for example around a sidewalk closure.',
    ),
    h(
      'p',
      null,
      'Quick math for closing a 12 ft lane at 45 mph: the merging taper is 12 × 45 = 540 ft. At 45 ft spacing that is 540 ÷ 45 = 12 gaps, or 13 devices, before you add the buffer and work area. For a longer planning calculation see the ',
      h('a', { href: '/blog/mutcd-taper-length-formula' }, 'MUTCD taper length formula guide'),
      '.',
    ),

    h('h2', null, 'Mistakes that force a redeploy'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Buying 18" cones for a 50 mph road.'), ' The MUTCD minimum there is 28", so you would have to redeploy the entire taper.'),
      h('li', null, h('strong', null, 'Engineer Grade sheeting at night.'), ' Looks fine in the yard, but dimmer in headlights. Check the project spec for the sheeting type.'),
      h('li', null, h('strong', null, 'Light bases on a windy bridge deck.'), ' A 4 lb tubular delineator base can slide across an open deck in wind. Use a heavier base or a sandbag.'),
      h('li', null, h('strong', null, 'Treating cones as permanent.'), ' Standard rubber-base cones fade, walk off, and get stolen inside a week of unattended deployment. For longer than that, buy a tubular delineator or a channelizer drum.'),
    ),

    h('h2', null, 'What to actually buy'),
    h(
      'p',
      null,
      'For a typical contractor outfitting a work truck:',
    ),
    h(
      'ul',
      null,
      h('li', null, '24× 28" traffic cones with two reflective bands (workhorse for day and night jobs)'),
      h('li', null, '8× 36" channelizer cones for jobs where the spec asks for a taller device'),
      h('li', null, '12× 36" tubular delineators on 10 lb bases for parking-lot striping and gore points'),
      h('li', null, 'Optional: 6× 42" channelizer drums if you ever take freeway-side work'),
    ),
    h(
      'p',
      null,
      'The ',
      h('a', { href: '/traffic-cones-for-sale' }, 'cones, drums, and channelizers page'),
      ' lists the device types covered here.',
    ),
  ),
  faqs: [
    {
      q: 'Are delineator cones the same as traffic cones?',
      a: 'Not exactly. "Delineator cone" usually refers to a 36"+ channelizing device that is taller and skinnier than a cone. A standard traffic cone is shorter (18", 28", or 36") and wider at the base. The MUTCD covers cones in Section 6K.03 and tubular markers in Section 6K.04.',
    },
    {
      q: 'When should I use a tubular delineator instead of a cone?',
      a: 'Use tubular delineators when the marker needs to stay in place semi-permanently (more than 2 weeks), when it sits at an edge or curve where a wider cone would block sightlines, and for parking-lot striping that needs to flex when bumped. Cones are for daytime, short-duration work-zone channelizing.',
    },
    {
      q: 'How far apart do I space delineator cones in a work zone?',
      a: 'MUTCD Section 6K.01 guidance is a maximum of the speed limit in feet in a taper and twice the speed limit in feet on a tangent. A 35 mph zone gets a device at least every 35 ft in the taper and every 70 ft on the straight section. To count taper devices, divide the taper length by the spacing and add one. Project specs may require tighter spacing.',
    },
    {
      q: 'Do delineator cones need reflective collars at night?',
      a: 'Devices used after dark must be retroreflective or lighted. On 28" to 36" cones the MUTCD pattern is a 6" white band 3 to 4 inches from the top and a 4" white band about 2 inches below it. The MUTCD does not name an ASTM sheeting type for cones, so check the project spec.',
    },
    {
      q: 'What size and cone weight should a delineator cone have?',
      a: 'For most road work, a 28" cone with two reflective bands meets the MUTCD minimum. A 36" cone weighing about 10–12 lb is easier to see on faster roads. Tubular delineators stand 28–48" on 4–10 lb bases and suit edges, curves, and parking lots. Long-term work zones and freeways often use a 42" channelizer drum with a 25–40 lb base. Check the project spec before you choose.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'channelizer-cones-guide',
    'traffic-delineators-guide',
    'mutcd-taper-length-formula',
  ],
}
