import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: school administrators, athletic directors and facilities staff.
 * Question: what does a graduation or game day crowd plan need?
 * Sources read 2026-12-28: NCS4 interscholastic athletics best practices guide (2015), 2010 ADA Standards sections 221 and 802,
 * NFHS emergency action plan article, CISA public gatherings page.
 */
export const articleGraduationGameDayCrowdPlan: Article = {
  slug: 'graduation-game-day-crowd-plan',
  title: 'Graduation and Game Day Crowd Plan for Schools',
  excerpt:
    'A one-page plan covers who is in charge, how people arrive, where they sit or stand, how they leave and what happens in an emergency. Here is how to build it.',
  metaDescription:
    'What a school graduation or game day crowd plan needs: entry lines, seating, barricade placement, exits, parking and emergency steps, with a worked example.',
  primaryKeyword: 'school event crowd control',
  secondaryKeywords: [
    'graduation crowd control',
    'game day crowd management',
    'graduation ceremony safety plan',
    'high school football game crowd control',
    'school event barricades',
  ],
  targetVolume: 50,
  datePublished: '2026-12-28',
  readMinutes: 6,
  heroImage: '/photos/blog/graduation-game-day-crowd-plan.webp',
  heroAlt: 'Large crowd lined up behind steel barricades at night',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A graduation or game day crowd plan needs six things: ',
      h('strong', null, 'one person in charge, an entry plan, a seating plan, clear exits, a parking and walking plan, and an emergency action plan.'),
      ' Barricades help with entry lines and closed areas. Keep them away from the edge of the field and out of every exit path.',
    ),

    h('h2', null, 'What goes in the plan?'),
    h('p', null, 'Put it on one page with a map, so every staff member and volunteer can carry it.'),
    table(
      ['Part', 'What to decide', 'Who to ask'],
      [
        ['Who is in charge', 'One lead, a backup, and how staff reach them', 'Principal or athletic director'],
        ['Entry', 'Which gates open, when, and how many people check tickets', 'Event staff'],
        ['Seating', 'How many people fit, and where wheelchair users and their guests sit', 'Fire official, facilities'],
        ['Exits', 'Which gates open at the end, and who opens them', 'Fire official'],
        ['Parking and walking', 'Where cars go, where people walk, and which lanes stay open for emergency vehicles', 'Police or school safety officer'],
        ['Emergencies', 'Medical help, lightning, evacuation, and who makes the call', 'Athletic trainer, local responders'],
      ],
    ),
    h(
      'p',
      null,
      'The fire official sets the capacity and may also require trained crowd managers. Ask about both early.',
    ),

    h('h2', null, 'How many entry points do you need?'),
    h(
      'p',
      null,
      'Work it out from the arrival rate. Divide the number of guests by the minutes you expect them to arrive in, then divide by how many people one checker can handle in a minute.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Example: '),
      '600 guests arriving over 45 minutes is about 13 people a minute. If checking one ticket takes 10 seconds, each checker handles 6 a minute. That means 3 checkers. Bag checks take longer, so time a few before the event and use your own number.',
    ),
    h(
      'p',
      null,
      'If the line will be long, fold it into lanes. Our guide to ',
      link('/blog/event-queue-line-barricade-layout', 'laying out a queue line'),
      ' shows the spacing and the panel count.',
    ),

    h('h2', null, 'Where should the barricades go?'),
    h('p', null, 'Steel crowd panels work well where people walk or wait in an orderly way:'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Entry lanes, '), 'so each checker has one line.'),
      h('li', null, h('strong', null, 'The procession route, '), 'where graduates walk from the building to their seats.'),
      h('li', null, h('strong', null, 'Closed areas, '), 'such as the back of the stage, sound equipment, or a hallway that is off limits.'),
    ),
    h('h3', null, 'Where they should not go'),
    h(
      'p',
      null,
      'Do not line the edge of a playing field with them. A ',
      link(
        'https://img.athleticbusiness.com/files/base/abmedia/all/document/2015/08/interscholastic_best_practices_guide_ncs4_2015.pdf',
        'best practices guide for school athletics',
      ),
      ' from the National Center for Spectator Sports Safety and Security (NCS4) says metal barricades and fencing should be avoided at field level, because they can quickly become a crushing hazard if fans rush the field. Staff, announcements and a plan for the last few minutes are better tools there.',
    ),
    h(
      'p',
      null,
      'Keep panels out of exit paths too, and never use them to block a road. They guide people on foot and do not stop vehicles. If a street or driveway has to close, see ',
      link('/blog/street-closure-for-event-barricades', 'how to close a street for an event'),
      '.',
    ),

    h('h2', null, 'Worked example: an outdoor graduation'),
    h(
      'p',
      null,
      'Here is a barricade count for 600 guests on a school field, using ',
      link('/products/steel-crowd-control-barricade-6-5-ft', '6.5 ft steel panels'),
      ':',
    ),
    table(
      ['Where', 'Layout', 'Panels'],
      [
        ['Entry', '3 lanes, each 19.5 ft long: 4 rows of 3 panels', '12'],
        ['Procession route', '52 ft, both sides: 2 rows of 8 panels', '16'],
        ['Behind the stage', 'One 26 ft row', '4'],
        ['Spares', 'For a bent panel or a change of plan', '3'],
        ['Total', '', '35'],
      ],
    ),
    h(
      'p',
      null,
      'Your own numbers will differ, so measure each stretch and divide by the panel length. The ',
      link('/tools/barricade-calculator', 'barricade calculator'),
      ' does this for any single row. If you are ready to list what you need, the ',
      link('#quote', 'quote form'),
      ' takes a count or a rough description of the layout.',
    ),
    h(
      'p',
      null,
      'If this is a once-a-year need, borrow from your town or rent. Buying makes more sense when the same panels cover games, open houses and graduation.',
    ),

    h('h2', null, 'How many wheelchair spaces should you plan for?'),
    h(
      'p',
      null,
      'The ',
      link('https://www.ada.gov/law-and-regs/design-standards/2010-stds/', '2010 ADA Standards'),
      ' set a minimum for places with fixed seating. It is also a useful starting point when you set out folding chairs:',
    ),
    table(
      ['Seats', 'Minimum wheelchair spaces'],
      [
        ['151 to 300', '5'],
        ['301 to 500', '6'],
        ['501 to 5,000', '6, plus 1 for each 150 seats (or part of 150) over 500'],
      ],
    ),
    h(
      'p',
      null,
      'For 600 seats that is 7 spaces. Each one needs a companion seat beside it. A single space is at least 36 in wide, and 48 in deep if people enter from the front or back. You may need more, so ask on the ticket form. Keep the route from parking to the seats at least 36 in clear, firm and free of cables.',
    ),

    h('h2', null, 'How do you handle parking and the end of the event?'),
    h(
      'p',
      null,
      'People arrive bit by bit but all leave at once, so plan the end as carefully as the start. The NCS4 guide advises keeping lanes open for ambulances and fire vehicles, lighting the parking areas after dark, and having staff there until they close.',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Mark one walking route from the seats to the parking lot, and keep cars out of it. ', link('/products/traffic-cone-28-inch-reflective', 'Reflective cones'), ' show the edge at night.'),
      h('li', null, 'Open every exit gate before the final whistle or the last name is called.'),
      h('li', null, 'Move entry lane panels aside once everyone is in, so they do not narrow the way out.'),
      h('li', null, 'Pick a spot for families to meet graduates that is away from the exits and the road.'),
      h('li', null, 'Decide in advance whether people can leave and come back in, and post it at the gate.'),
    ),

    h('h2', null, 'What about emergencies?'),
    h(
      'p',
      null,
      'The ',
      link('https://nfhs.org/stories/emergency-action-plans-practice-makes-perfect', 'National Federation of State High School Associations'),
      ' recommends a written emergency action plan for each venue that hosts students, staff and spectators. That includes the auditorium as well as the field. Share it with everyone who has a role and practice it.',
    ),
    h(
      'p',
      null,
      'For outdoor events, include lightning. The NCS4 guide says to stop and take shelter when you hear thunder, then wait 30 minutes after the last thunder or flash. For security planning, the Cybersecurity and Infrastructure Security Agency has ',
      link('https://www.cisa.gov/topics/physical-security/securing-public-gatherings', 'free resources for public gatherings'),
      '. Your local police and fire departments should see the plan before the day.',
    ),
  ),
  faqs: [
    {
      q: 'What should a school graduation crowd plan include?',
      a: 'One person in charge, an entry plan, a seating plan with wheelchair spaces, clear exits, a parking and walking plan, and a written emergency action plan. Share it with the fire official and police before the event.',
    },
    {
      q: 'Should you put barricades around a football field on game day?',
      a: 'Not steel crowd panels at the edge of the field. A national best practices guide for school athletics says metal barricades at field level can become a crushing hazard. Use them for entry lines and closed areas instead.',
    },
    {
      q: 'How many people do you need checking tickets?',
      a: 'Divide guests by the minutes they arrive in, then by how many people one checker handles a minute. For 600 guests over 45 minutes at 6 a minute each, that is 3 checkers. Bag checks need more.',
    },
    {
      q: 'How many wheelchair spaces does a graduation for 600 people need?',
      a: 'The 2010 ADA Standards call for at least 7 spaces in a 600-seat venue with fixed seating, each with a companion seat. Use the same number as a starting point for folding chairs, and ask families what they need.',
    },
  ],
  relatedProducts: [
    { label: 'Schools and campuses', path: '/uses/schools-and-campuses' },
    { label: 'Crowd control barricades', path: '/crowd-control-barricades' },
    { label: '6.5 ft steel barricade', path: '/products/steel-crowd-control-barricade-6-5-ft' },
    { label: 'Reflective 28 in cone', path: '/products/traffic-cone-28-inch-reflective' },
  ],
  relatedArticles: ['event-queue-line-barricade-layout', 'street-closure-for-event-barricades', 'bike-rack-barricades-events-guide'],
}
