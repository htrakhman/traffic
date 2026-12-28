import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "MUTCD taper length" (~720/mo).
 * Secondary: "taper length formula", "lane closure taper", "NJDOT taper length".
 * AEO wedge: gives the two formulas + a 3-row worked-example table in the
 * answer span — exactly the structure AI engines quote.
 */
export const articleMutcdTaperLengthFormulaNj: Article = {
  slug: 'mutcd-taper-length-formula',
  title: 'MUTCD Taper Length Formula: How to Calculate Lane-Closure Tapers (With Worked Examples)',
  excerpt:
    'Two MUTCD taper formulas, three worked examples, and a quick-reference table for 25–65 mph roads. Plus what state and local requirements can add on top.',
  metaDescription:
    'MUTCD taper length formula explained: L = WS²/60 at 40 mph or less and L = WS at 45 mph or more. Worked examples and a 25–65 mph reference table.',
  primaryKeyword: 'MUTCD taper length',
  secondaryKeywords: [
    'taper length formula',
    'MUTCD taper formula',
    'lane closure taper',
    'work zone taper calculation',
  ],
  targetVolume: 720,
  datePublished: '2026-04-27',
  dateModified: '2026-04-28',
  readMinutes: 8,
  heroImage: '/photos/blog/mutcd-taper-length-formula.webp',
  heroAlt: 'Orange cones set in a long line beside a city road',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'The MUTCD gives you two taper-length formulas. ',
      h('strong', null, 'For posted speeds 40 mph and below: L = (W × S²) ÷ 60.'),
      ' ',
      h('strong', null, 'For speeds of 45 mph and above: L = W × S.'),
      ' W is the width of the offset (typically the 10–12 ft lane width) and S is the speed limit in mph. On a 12-ft lane at 40 mph that is a 320-ft taper; at 55 mph it is 660 ft. Below are worked examples at common speeds and the spacing rules that go with them.',
    ),

    h('h2', null, 'The two formulas, side by side'),
    h(
      'p',
      null,
      'A taper is the diagonal section of cones, drums, or vertical panels that moves traffic out of the closing lane. Taper length L is the longitudinal distance over which that lateral shift happens. The formula changes between 40 and 45 mph: the low-speed version grows with the square of the speed, and the high-speed version is a ',
      h('em', null, 'straight multiple'),
      ' of offset and speed.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Speeds ≤ 40 mph: L = (W × S²) ÷ 60.'),
      ' Use this whenever the posted speed limit is 40 mph or less. (Some agencies use the prevailing 85th-percentile speed if it is materially higher than the posted limit; check your TCP review notes.)',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Speeds of 45 mph and above: L = W × S.'),
      ' Use this for all roads posted at 45 mph or more.',
    ),
    h(
      'p',
      null,
      'L is the merging taper length. Shifting, shoulder, and downstream tapers are sized separately, so take those lengths from the traffic control plan or the MUTCD Part 6 tables.',
    ),

    h('h2', null, 'Quick-reference table — most common scenarios'),
    h('p', null, 'Round up taper length to the next 5 ft for clean cone spacing. All values assume a standard 12-ft travel lane.'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Speed'),
            h('th', { className: 'text-left p-2 border-b' }, 'Formula'),
            h('th', { className: 'text-left p-2 border-b' }, 'Taper L'),
            h('th', { className: 'text-left p-2 border-b' }, 'Max. cone spacing in taper'),
            h('th', { className: 'text-left p-2 border-b' }, 'Cones in taper at that spacing'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, '25 mph'), h('td', { className: 'p-2' }, '12×625÷60'), h('td', { className: 'p-2' }, '125 ft'), h('td', { className: 'p-2' }, '25 ft'), h('td', { className: 'p-2' }, '6')),
          h('tr', null, h('td', { className: 'p-2' }, '30 mph'), h('td', { className: 'p-2' }, '12×900÷60'), h('td', { className: 'p-2' }, '180 ft'), h('td', { className: 'p-2' }, '30 ft'), h('td', { className: 'p-2' }, '7')),
          h('tr', null, h('td', { className: 'p-2' }, '35 mph'), h('td', { className: 'p-2' }, '12×1225÷60'), h('td', { className: 'p-2' }, '245 ft'), h('td', { className: 'p-2' }, '35 ft'), h('td', { className: 'p-2' }, '8')),
          h('tr', null, h('td', { className: 'p-2' }, '40 mph'), h('td', { className: 'p-2' }, '12×1600÷60'), h('td', { className: 'p-2' }, '320 ft'), h('td', { className: 'p-2' }, '40 ft'), h('td', { className: 'p-2' }, '9')),
          h('tr', null, h('td', { className: 'p-2' }, '45 mph'), h('td', { className: 'p-2' }, '12×45'), h('td', { className: 'p-2' }, '540 ft'), h('td', { className: 'p-2' }, '45 ft'), h('td', { className: 'p-2' }, '13')),
          h('tr', null, h('td', { className: 'p-2' }, '50 mph'), h('td', { className: 'p-2' }, '12×50'), h('td', { className: 'p-2' }, '600 ft'), h('td', { className: 'p-2' }, '50 ft'), h('td', { className: 'p-2' }, '13')),
          h('tr', null, h('td', { className: 'p-2' }, '55 mph'), h('td', { className: 'p-2' }, '12×55'), h('td', { className: 'p-2' }, '660 ft'), h('td', { className: 'p-2' }, '55 ft'), h('td', { className: 'p-2' }, '13')),
          h('tr', null, h('td', { className: 'p-2' }, '65 mph'), h('td', { className: 'p-2' }, '12×65'), h('td', { className: 'p-2' }, '780 ft'), h('td', { className: 'p-2' }, '65 ft'), h('td', { className: 'p-2' }, '13')),
        ),
      ),
    ),
    h('p', null, 'MUTCD Section 6K.01 guidance is that taper spacing in feet should be no more than the speed limit in mph. Through the buffer and activity area, spacing can go up to twice the speed limit. The cone count is the taper length divided by the spacing, rounded up, plus one for the first cone.'),

    h('h2', null, 'Worked example 1 — 40 mph county road, single lane closed'),
    h(
      'p',
      null,
      'Setup: county collector road, 40 mph posted, two 12-ft lanes, taking the right-hand lane for a sewer cut.',
    ),
    h(
      'ul',
      null,
      h('li', null, 'L = (12 × 40²) ÷ 60 = (12 × 1600) ÷ 60 = ', h('strong', null, '320 ft taper')),
      h('li', null, 'Cones in taper: 320 ÷ 40 ft maximum spacing = 8 gaps, plus the first cone → ', h('strong', null, '9 cones in the taper')),
      h('li', null, '100 ft buffer + 300 ft work area = 400 ft at up to 80 ft spacing → ', h('strong', null, '5 cones')),
      h('li', null, 'Downstream taper: length per the plan, commonly a few cones → ', h('strong', null, '3 cones')),
      h('li', null, h('strong', null, 'Total: 17 cones plus 25% spares = about 22 cones')),
    ),

    h('h2', null, 'Worked example 2 — 55 mph state route'),
    h(
      'p',
      null,
      'Setup: state route, 55 mph posted, three lanes in one direction, taking the right lane for paving.',
    ),
    h(
      'ul',
      null,
      h('li', null, 'L = 12 × 55 = ', h('strong', null, '660 ft taper')),
      h('li', null, 'Channelizers in taper: 660 ÷ 55 ft maximum spacing = 12 gaps, plus the first device → ', h('strong', null, '13 cones or drums')),
      h('li', null, '200 ft buffer + 1500 ft work area = 1700 ft at up to 110 ft spacing → ', h('strong', null, '16 cones or drums')),
      h('li', null, 'Cones here must be at least 28 inches tall. Some agencies call for drums or vertical panels instead of cones on high-speed roads, so check the project spec'),
      h('li', null, 'Plus the arrow board, advance signs, and shadow vehicle the traffic control plan calls for'),
    ),

    h('h2', null, 'Worked example 3 — 25 mph residential street'),
    h(
      'p',
      null,
      'Setup: residential street, 25 mph, single lane each way, closing one direction for a curb cut.',
    ),
    h(
      'ul',
      null,
      h('li', null, 'L = (12 × 25²) ÷ 60 = (12 × 625) ÷ 60 = ', h('strong', null, '125 ft taper')),
      h('li', null, 'Cones in taper: 125 ÷ 25 ft maximum spacing = 5 gaps, plus the first cone → ', h('strong', null, '6 cones')),
      h('li', null, 'On a residential street, plan for one-way alternating traffic with a flagger pair, or a Type III barricade closure with a posted detour'),
      h('li', null, 'Plus advance signs (W20-1 ROAD WORK AHEAD, W20-7 FLAGGER, etc.)'),
    ),

    h('h2', null, 'When the formula is not enough'),
    h(
      'p',
      null,
      'The formula gives a starting point. Several real-world conditions can push you longer:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Curves and crests:'), ' if a driver cannot see the start of your taper at full sight-distance, push the taper back so it is visible from a safe stopping distance.'),
      h('li', null, h('strong', null, 'Heavy trucks:'), ' commercial vehicles need more distance to slow and shift. On freight-heavy corridors, ask the engineer whether the taper should be longer.'),
      h('li', null, h('strong', null, 'Wet or icy weather:'), ' some agencies require a longer taper in winter. Check the TCP submittal notes.'),
      h('li', null, h('strong', null, 'Adjacent tapers:'), ' if you have two closures back to back, the second taper starts after the first activity area ends, not where the first taper ends.'),
    ),

    h('h2', null, 'What state and local requirements can add on top of the MUTCD'),
    h(
      'p',
      null,
      'The federal MUTCD is the floor. Check these before you finalize a taper:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'State DOT standard details:'), ' check your state DOT\'s standard for whether it calls for drums rather than cones in the taper, and at what spacing.'),
      h('li', null, h('strong', null, 'Toll road authorities:'), ' some publish their own work-zone standards, so check lighting, arrow board placement, and shadow-vehicle requirements before working on one of their roads.'),
      h('li', null, h('strong', null, 'Municipal permits:'), ' these can add overnight setback requirements, longer advance signing, or mandate Type III at the start of every taper. Read the permit, do not assume.'),
    ),

    h('h2', null, 'Common taper mistakes inspectors flag'),
    h(
      'ul',
      null,
      h('li', null, 'Computing taper for a 30-ft lane width when the actual lane is 11 ft (use the offset, not the road width).'),
      h('li', null, 'Skipping the downstream taper when the traffic control plan shows one.'),
      h('li', null, 'Compressing the taper to fit a short approach. If your taper does not fit, move the work zone or get a different setup approved — do not just shorten L.'),
      h('li', null, 'Using cones shorter than 28 inches on a road posted at 45 mph or more, or light cones that move in truck wash. Check whether the project spec calls for drums or vertical panels.'),
      h('li', null, 'Mixing channelizer types within the taper (some cones, some drums). Pick one and stay consistent.'),
    ),

    h('h2', null, 'Need the full setup, not just the math?'),
    h(
      'p',
      null,
      'If you also need to place an arrow board, advance signing, and buffer-area gear, the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'cone taper calculator'),
      ' generates a work-zone layout from a couple of inputs.',
    ),
  ),
  faqs: [
    {
      q: 'What is the MUTCD taper length formula?',
      a: 'For roads with a posted speed of 40 mph or below, L = (W × S²) ÷ 60. For roads posted at 45 mph or above, L = W × S. W is the lateral offset in feet (usually the lane width) and S is the speed limit in mph. L is the merging taper length; shifting, shoulder, and downstream tapers are sized separately.',
    },
    {
      q: 'How do I calculate taper length on a 45 mph road?',
      a: 'On a 45 mph road with a 12-ft lane, L = 12 × 45 = 540 ft. Spacing in the taper is no more than 45 ft, so 540 ÷ 45 = 12 gaps, or 13 channelizers. Cones must be at least 28 inches tall at this speed. Some agencies call for drums, so check the project spec.',
    },
    {
      q: 'What is the difference between a merging taper and a shifting taper?',
      a: 'A merging taper closes a lane outright, so drivers must merge into another lane. Use the full L from the MUTCD formula. A shifting taper moves traffic sideways while keeping the same number of lanes, and a downstream taper opens the road back up after the work area. Take their lengths from the traffic control plan or the MUTCD Part 6 tables.',
    },
    {
      q: 'Do I have to use the posted speed limit, or the actual prevailing speed?',
      a: 'Practice varies. Some agencies use the higher of the posted speed limit or the 85th-percentile speed. Check which one your state DOT uses for design. When in doubt, ask the engineer, or use the higher number.',
    },
    {
      q: 'Can I shorten the taper if I do not have enough room?',
      a: 'No — not without a formal engineering deviation approved by the road owner. If your taper does not fit, the safer responses are: relocate the work zone, use a different lane configuration (e.g., one-way alternating with flaggers), or add advance warning further upstream and reduce the posted speed via signs (with the agency\'s approval).',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
    { label: 'Barricades & Barriers', path: '/barricades' },
  ],
  relatedArticles: [
    'how-many-cones-for-lane-closure',
    'uniform-traffic-control-devices-mutcd-guide',
    'type-iii-barricade-vs-type-i-type-ii',
  ],
}
