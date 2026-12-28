import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

const link = (href: string, text: string) => h('a', { href }, text)
const row = (tag: 'th' | 'td', cells: string[]) =>
  h('tr', { className: 'border-b' }, ...cells.map((c) => h(tag, { className: 'text-left p-2' }, c)))

/**
 * ICP: event producers and venue managers.
 * Question: how do I lay out a queue line with barricades, and how many panels does it take?
 * Sources read 2026-12-27: FHWA-IP-88-019 pedestrian facilities handbook (queue spacing), US Access Board guide to ADA chapter 4,
 * OSHA crowd management fact sheet.
 */
export const articleEventQueueLineBarricadeLayout: Article = {
  slug: 'event-queue-line-barricade-layout',
  title: 'How to Lay Out a Queue Line With Barricades',
  excerpt:
    'Count the people waiting at your busiest moment, allow about 3 ft of line each, then fold the line into lanes. Here is the math, with a worked example.',
  metaDescription:
    'How to lay out an event queue line with barricades: how much space each person needs, lane and turn widths, and how many panels a switchback line takes.',
  primaryKeyword: 'queue barricade',
  secondaryKeywords: [
    'queue line barricades',
    'crowd control barricade layout',
    'switchback queue layout',
    'serpentine queue barricades',
    'event entry line layout',
  ],
  targetVolume: 50,
  datePublished: '2026-12-27',
  readMinutes: 6,
  heroImage: '/photos/blog/event-queue-line-barricade-layout.webp',
  heroAlt: 'Belt stanchions set up for a queue line in a terminal',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'To lay out a queue line, ',
      h('strong', null, 'count the most people who will wait at one time, allow about 3 ft of line for each, and fold that length into side-by-side lanes.'),
      ' Make the lanes about 5 ft wide so a wheelchair fits through the turns, and start the line away from the door. For 80 people, that works out to about 50 short barricades.',
    ),

    h('h2', null, 'Step 1: Count the people waiting, not the total crowd'),
    h(
      'p',
      null,
      'A queue only has to hold the people standing in it. Multiply how many people arrive per minute at the busiest time by how many minutes each one waits.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Example: '),
      'if 8 people arrive each minute and the wait is 10 minutes, about 80 people are in line at once. If people arrive faster than you can check them in, the line keeps growing until arrivals slow down. More barricades will not fix that. Another check-in point will.',
    ),

    h('h2', null, 'Step 2: Turn people into feet of line'),
    h(
      'p',
      null,
      'A ',
      link('https://rosap.ntl.bts.gov/view/dot/8697/dot_8697_DS1.pdf', 'Federal Highway Administration handbook on pedestrian facilities'),
      ' groups waiting lines by how much room each person has. These are three of its levels:',
    ),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h('thead', null, row('th', ['How it feels', 'Space between people', 'Area per person'])),
        h(
          'tbody',
          null,
          row('td', ['Room to move around', '3.5 to 4 ft', '10 to 13 sq ft']),
          row('td', ['Comfortable, some shuffling', '3 to 3.5 ft', '7 to 10 sq ft']),
          row('td', ['Tight, hard to pass', '2 to 3 ft', '3 to 7 sq ft']),
        ),
      ),
    ),
    h(
      'p',
      null,
      'For a single-file event line, 3 ft per person is a sensible starting point. Allow more for strollers, coolers or bags. In our example, 80 people at 3 ft each need 240 ft of line.',
    ),

    h('h2', null, 'Step 3: Set the lane and turn widths'),
    h(
      'p',
      null,
      'Plan the line so that someone using a wheelchair can go through it like everyone else. The ',
      link('https://www.access-board.gov/ada/guides/chapter-4-accessible-routes/', 'US Access Board guide to accessible routes'),
      ' gives these minimums:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Straight lane: '), '36 in clear.'),
      h('li', null, h('strong', null, 'U-turn around a narrow divider: '), '48 in clear at the turn and 42 in on the way in and out, or 60 in at the turn. A row of barricades counts as a narrow divider.'),
      h('li', null, h('strong', null, 'Passing space: '), 'a 60 by 60 in space at least every 200 ft.'),
    ),
    h(
      'p',
      null,
      'Those are clear widths, and barricade feet stick out into the lane. Measure between the feet, not between the panels. Setting the rows about 5 ft apart leaves some margin. Ask your building or fire official what else applies to your site.',
    ),

    h('h2', null, 'Step 4: Fold the line and count the panels'),
    h(
      'p',
      null,
      'A folded line, also called a switchback, takes less room and fewer panels than a straight one, because each inside row serves two lanes. Here is the 240 ft line folded into 5 lanes, using ',
      link('/products/steel-crowd-control-barricade-6-5-ft', '6.5 ft steel barricades'),
      ':',
    ),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h('thead', null, row('th', ['Part of the layout', 'Panels', 'Total'])),
        h(
          'tbody',
          null,
          row('td', ['2 outside rows, 52 ft each', '8 per row', '16']),
          row('td', ['4 inside rows, one panel shorter to leave a turn', '7 per row', '28']),
          row('td', ['2 ends, 25 ft each with one opening', '3 per end', '6']),
          row('td', ['Whole queue', '', '50']),
        ),
      ),
    ),
    h(
      'p',
      null,
      'The block is about 52 by 25 ft and gives 260 ft of line, enough for about 86 people. Leaving one panel out of each inside row makes a 6.5 ft turn. Alternate the side the gap is on, so people walk the full length of every lane.',
    ),
    h(
      'p',
      null,
      'The same 240 ft as one straight lane, with barricades on both sides, would take 74 panels. Add a few spares either way. The ',
      link('/tools/barricade-calculator', 'barricade calculator'),
      ' gives the count for any single row. If you want a second opinion on your count, send the sketch and the number of people through the ',
      link('#quote', 'quote form'),
      '.',
    ),

    h('h2', null, 'Step 5: Plan the start, the end and the way out'),
    h(
      'p',
      null,
      'OSHA publishes ',
      link('https://www.osha.gov/sites/default/files/publications/CROWD_CONTROL.pdf', 'crowd management guidelines'),
      ' for big retail sales. The advice suits most event entrances too:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Start the line away from the entrance. '), 'That leaves room to let people in as small groups.'),
      h('li', null, h('strong', null, 'Build in breaks and turns. '), 'They lower the risk of people at the back pushing into those in front.'),
      h('li', null, h('strong', null, 'Keep exits clear. '), 'Never run a line across an exit door or block one.'),
      h('li', null, h('strong', null, 'Set up before anyone arrives. '), 'It is hard to build a line around a crowd that has already formed.'),
      h('li', null, h('strong', null, 'Put staff beside the line, '), 'not in the path of people walking in.'),
    ),
    h(
      'p',
      null,
      'Decide in advance where the line goes if it outgrows the lanes, and keep that path off the road and away from parked cars. Steel crowd barricades guide people on foot. They do not stop vehicles, so a line beside traffic needs its own plan with your town or police department.',
    ),

    h('h2', null, 'Barricades or belt posts?'),
    h(
      'p',
      null,
      'Steel barricades suit outdoor lines, uneven ground and crowds that lean. Shorter panels are easier to fit into turns. ',
      link('/products/retractable-belt-stanchion', 'Belt posts'),
      ' suit indoor lobbies and calm lines that change shape during the day. A low-turnout event may need neither: a sign and a volunteer can be enough. For a single event, borrowing or renting often makes more sense than buying.',
    ),

    h('h2', null, 'On the day'),
    h(
      'ol',
      null,
      h('li', null, 'Mark the corners of the block with chalk or cones.'),
      h('li', null, 'Set the outside rows first, then the inside rows, then the ends.'),
      h('li', null, 'Walk it with a stroller or wheelchair, and widen any turn that feels tight.'),
      h('li', null, 'Put one sign where the line starts and one where people are called forward.'),
      h('li', null, 'When it is quiet, open a gap in the inside rows so nobody walks an empty maze.'),
    ),
  ),
  faqs: [
    {
      q: 'How much space does each person need in a queue line?',
      a: 'About 3 ft of line in a single-file queue. A federal pedestrian handbook puts people 3 to 3.5 ft apart at a comfortable level, or 7 to 10 square feet each. Allow more for strollers and bags.',
    },
    {
      q: 'How wide should a queue lane be?',
      a: 'The ADA minimum for an accessible route is 36 in clear, with 48 in at a U-turn around a narrow divider and 42 in on either side of it. Setting barricade rows about 5 ft apart leaves room for the feet.',
    },
    {
      q: 'How many barricades do I need for a line of 80 people?',
      a: 'About 50 panels at 6.5 ft, folded into 5 lanes of 52 ft, plus a few spares. A straight lane with barricades on both sides takes about 74 panels for the same number of people.',
    },
    {
      q: 'Is a switchback line better than a straight line?',
      a: 'It takes less room and fewer panels, and turns help stop people at the back from pushing forward. A straight line is fine when it is short or when the only space is a long, narrow walkway.',
    },
  ],
  relatedProducts: [
    { label: 'Crowd control barricades', path: '/crowd-control-barricades' },
    { label: '6.5 ft steel barricade', path: '/products/steel-crowd-control-barricade-6-5-ft' },
    { label: 'Retractable belt stanchions', path: '/products/retractable-belt-stanchion' },
    { label: 'Event crowd control', path: '/uses/event-crowd-control' },
  ],
  relatedArticles: ['bike-rack-barricades-events-guide', 'street-closure-for-event-barricades', 'crowd-control-barriers-buying-guide'],
}
