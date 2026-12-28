import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: contractors, schools, churches, towns, facility managers. Search Console (Dec 2026): "what sign should be used where
 * pedestrian flow is restricted or rerouted by work activities", "mutcd pedestrian signs", "r1-5 sign", "r9-11 sign", "r9-3a", "is a
 * pedestrian sign a regulatory sign". Rewritten 2026-12-28 from MUTCD 11th edition Chapters 2B, 2C and Part 6 (sidewalk closure
 * signs). The old version had wrong codes.
 */
export const articlePedestrianSignsPillarGuide: Article = {
  slug: 'pedestrian-signs-pillar-guide',
  title: 'Pedestrian Signs: MUTCD Codes, Sizes and Which to Use',
  excerpt:
    'Pedestrian signs do three jobs: warn drivers, tell drivers or walkers what to do, and send walkers around a closed sidewalk. Here are the codes, sizes and where each one goes.',
  metaDescription:
    'Pedestrian signs explained: crossing, crosswalk and sidewalk closed signs, with MUTCD codes, standard sizes, and which one to use for each situation.',
  primaryKeyword: 'pedestrian signs',
  secondaryKeywords: ['mutcd pedestrian signs', 'pedestrian crossing signs', 'sidewalk closed sign', 'in-street pedestrian sign', 'r9-11 sign', 'r1-5 sign', 'pedestrian detour sign'],
  targetVolume: 5000,
  datePublished: '2026-05-03',
  dateModified: '2026-12-28',
  readMinutes: 6,
  heroImage: '/photos/blog/pedestrian-signs-pillar-guide.webp',
  heroAlt: 'Orange pedestrian detour sign with an arrow beside a sidewalk',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'Pedestrian signs do three jobs: warn drivers that people may cross, tell drivers or walkers what to do, and guide walkers around a closed sidewalk.'),
      ' The most common one is the W11-2, a diamond with a walking person. The codes come from the MUTCD, the national sign manual, and they are the clearest way to order the right sign.',
    ),

    h('h2', null, 'Which pedestrian sign do you need?'),
    table(
      ['Situation', 'Sign', 'Code'],
      [
        ['Warn drivers about a crossing', 'Walking person on a diamond', 'W11-2'],
        ['Mark the crossing itself', 'Same sign with a diagonal arrow plaque', 'W11-2 with W16-7P'],
        ['School crossing', 'Two walkers on a pentagon', 'S1-1'],
        ['Reminder in the road at the crosswalk', 'In-street yield or stop sign', 'R1-6 or R1-6a'],
        ['Show drivers where to wait', 'Yield Here or Stop Here for pedestrians', 'R1-5 series'],
        ['Stop people crossing at a bad spot', 'No Pedestrian Crossing', 'R9-3'],
        ['Sidewalk closed', 'Sidewalk Closed', 'R9-9'],
        ['Send walkers across the street', 'Sidewalk Closed, Use Other Side', 'R9-10'],
        ['Warn walkers before the closure', 'Sidewalk Closed Ahead, Cross Here', 'R9-11'],
        ['Show a detour route for walkers', 'Pedestrian Detour', 'M4-9b'],
      ],
    ),

    h('h2', null, 'What sign is used where work restricts or reroutes pedestrians?'),
    h(
      'p',
      null,
      h('strong', null, 'Use a Sidewalk Closed sign where the walking path is restricted, and a Pedestrian Detour sign where walkers are sent another way.'),
      ' Sidewalk Closed signs are the R9-9, R9-10 and R9-11 series. Detour signs are the M4-9b for walkers, or the M4-9a where bikes share the route.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'R9-9, Sidewalk Closed: '), 'at the start of the closed section, and at the intersection before it.'),
      h('li', null, h('strong', null, 'R9-10, Use Other Side: '), 'where there is a sidewalk across the street that people can use.'),
      h('li', null, h('strong', null, 'R9-11, Sidewalk Closed Ahead, Cross Here: '), 'at the corner before the closure, so nobody has to walk back or step into the road.'),
    ),
    h(
      'p',
      null,
      'These signs are usually mounted on a barricade that a person using a cane can detect. The temporary route must also work for people with disabilities, so follow the project plan. See ',
      link('https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part6.pdf', 'Part 6 of the MUTCD, 11th edition'),
      '.',
    ),

    h('h2', null, 'Is a pedestrian sign a regulatory sign or a warning sign?'),
    h('p', null, 'It can be either. The color and shape tell you:'),
    table(
      ['Kind', 'Looks like', 'Examples'],
      [
        ['Warning', 'Yellow or fluorescent yellow-green diamond', 'W11-2'],
        ['School', 'Fluorescent yellow-green pentagon', 'S1-1'],
        ['Regulatory', 'Mostly white with black, some with red', 'R1-5, R1-6, R9-3, R9-9'],
        ['Temporary guide', 'Orange with black', 'M4-9b detour'],
      ],
    ),
    h('p', null, 'Sidewalk Closed signs are also sold in orange, but the national design is black on white because it is a regulatory sign. Check which one your plan calls for.'),

    h('h2', null, 'Standard pedestrian sign sizes'),
    table(
      ['Sign', 'Standard size on an ordinary road'],
      [
        ['W11-2 pedestrian', '30 x 30 in; 36 x 36 in on multi-lane roads'],
        ['W16-7P arrow plaque', '21 x 15 in'],
        ['W16-9P Ahead plaque', '24 x 12 in'],
        ['R9-2 Cross Only at Crosswalks', '12 x 18 in'],
        ['R9-3 No Pedestrian Crossing, symbol', '18 x 18 in'],
        ['R9-3a No Pedestrian Crossing, words', '12 x 18 in'],
        ['R9-9 Sidewalk Closed', '24 x 12 in'],
        ['R9-11 Sidewalk Closed Ahead, Cross Here', '24 x 18 in'],
      ],
    ),
    h(
      'p',
      null,
      'Larger sizes are listed for bigger roads. A plaque must match the background color of the sign above it. The size tables are in ',
      link('https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/Chapter2b.pdf', 'Chapter 2B'),
      ' and ',
      link('https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/Chapter2c.pdf', 'Chapter 2C'),
      '.',
    ),

    h('h2', null, 'Where can an in-street pedestrian sign go?'),
    h('p', null, 'The R1-6 (yield) and R1-6a (stop) signs stand in the road at the crosswalk. Your state law decides which wording applies. The main rules:'),
    h(
      'ul',
      null,
      h('li', null, 'Place it at the crosswalk, on the center line, a lane line, the edge line or a median island.'),
      h('li', null, 'Do not mount it on a post at the left or right side of the road.'),
      h('li', null, 'Do not use it where a traffic signal or pedestrian hybrid beacon controls that approach.'),
      h('li', null, 'Keep the top no more than 4 ft above the pavement.'),
    ),
    h('p', null, 'It adds to the W11-2 sign at the crossing. It does not replace it.'),
    h(
      'p',
      null,
      'The R1-5 series looks similar but does a different job. It goes at a yield or stop line set back from the crosswalk, and tells drivers where to wait.',
    ),

    h('h2', null, 'What about parking lots, schools and churches?'),
    h(
      'p',
      null,
      'On your own property you choose the signs, though local rules can still apply. Using the standard designs helps, because drivers already know them. On a public street, the town, county or state decides what goes up, so ask before you install anything.',
    ),
    h(
      'p',
      null,
      'For event days, portable signs and ',
      link('/products/pedestrian-barricade', 'pedestrian barricades'),
      ' can guide people from parking to the door. The ',
      link('/blog/graduation-game-day-crowd-plan', 'school crowd plan guide'),
      ' shows how the pieces fit together.',
    ),

    h('h2', null, 'What to put in a quote request'),
    h(
      'p',
      null,
      'List the sign code, size and quantity, and whether you need posts, brackets or portable stands. If you do not know the code, describe the spot and what people should do there. Start with the ',
      link('/products/pedestrian-crossing-sign', 'pedestrian crossing sign'),
      ' or the ',
      link('/products/sidewalk-closed-sign', 'sidewalk closed sign'),
      ', or use the ',
      link('#quote', 'quote form'),
      ' here. For more on crossings, read the ',
      link('/blog/pedestrian-crossing-signs-mutcd-guide', 'pedestrian crossing sign guide'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'What sign should be used where pedestrian flow is restricted or rerouted by work activities?',
      a: 'A Sidewalk Closed sign (R9-9, R9-10 or R9-11) where the path is restricted, and a Pedestrian Detour sign (M4-9b, or M4-9a with bikes) where walkers are rerouted.',
    },
    {
      q: 'What is the standard pedestrian crossing sign?',
      a: 'The W11-2, a yellow or fluorescent yellow-green diamond with a walking person. At the crossing itself it is paired with a diagonal arrow plaque, the W16-7P.',
    },
    {
      q: 'What size is a pedestrian crossing sign?',
      a: 'The W11-2 is 30 x 30 inches on an ordinary road and 36 x 36 inches on multi-lane roads.',
    },
    {
      q: 'What is an R9-11 sign?',
      a: 'It reads Sidewalk Closed Ahead, Cross Here, with an arrow. It goes at the corner before a closed sidewalk so walkers can cross in time.',
    },
    {
      q: 'What is the difference between R1-5 and R1-6 signs?',
      a: 'R1-5 signs show drivers where to yield or stop, at a line set back from the crosswalk. R1-6 signs stand in the road at the crosswalk and remind drivers of the state law.',
    },
    {
      q: 'Is a pedestrian sign regulatory?',
      a: 'Some are. Diamond signs such as W11-2 are warning signs. White signs such as No Pedestrian Crossing (R9-3) and Sidewalk Closed (R9-9) are regulatory.',
    },
  ],
  relatedProducts: [
    { label: 'Pedestrian crossing sign', path: '/products/pedestrian-crossing-sign' },
    { label: 'Sidewalk closed sign', path: '/products/sidewalk-closed-sign' },
    { label: 'Pedestrian barricade', path: '/products/pedestrian-barricade' },
    { label: 'Traffic signs', path: '/traffic-signs' },
  ],
  relatedArticles: ['pedestrian-crossing-signs-mutcd-guide', 'pedestrian-crosswalk-signs-mutcd', 'traffic-control-signs-mutcd-guide'],
}
