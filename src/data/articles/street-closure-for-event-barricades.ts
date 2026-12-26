import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

const link = (href: string, text: string) => h('a', { href }, text)
const source = (href: string, text: string) => h('a', { href, target: '_blank', rel: 'noopener' }, text)

/**
 * ICP: churches, schools, civic groups and small event producers closing a street.
 * Question: what do I need to close a street, and which barricade does which job?
 * City rules were read on the cities' own pages on 2026-12-26 (linked in the text).
 */
export const articleStreetClosureForEventBarricades: Article = {
  slug: 'street-closure-for-event-barricades',
  title: 'How to Close a Street for an Event: Permits, Barricades and Layout',
  excerpt:
    'Closing a street takes a permit, road barricades at each end, and a separate plan for the crowd inside. Here is how to work out what you need, with real rules from New Jersey towns and larger cities.',
  metaDescription:
    'How to close a street for a block party, church or school event: permit lead times, which barricades close a road, and which ones only manage the crowd.',
  primaryKeyword: 'street closure for event',
  secondaryKeywords: [
    'block party barricades',
    'street closure barricades',
    'road closed barricade',
    'event barricades',
    'block party permit NJ',
  ],
  targetVolume: 500,
  datePublished: '2026-12-26',
  readMinutes: 6,
  heroImage: '/photos/use-event-crowd-control.webp',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'To close a street for an event you need three things: ',
      h('strong', null, 'written approval from the town, road barricades with "Road Closed" signs at every point where a car could enter, and a clear lane for emergency vehicles.'),
      ' If a crowd will gather, you also need crowd control barricades inside the closure. Those are a different product, and they cannot do the first job.',
    ),

    h('h2', null, 'Road barricades and crowd barricades are not the same thing'),
    h(
      'p',
      null,
      'These two get mixed up often. The steel "bike rack" panels you see at concerts are made to guide people on foot. San Francisco says it directly in its ',
      source('https://www.sf.gov/guide-to-street-barricades-for-special-events', 'guide to street barricades for special events'),
      ': you may use crowd control barricades to help manage pedestrians, but you cannot use them to close streets.',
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
            h('th', { className: 'text-left p-2' }, 'Job'),
            h('th', { className: 'text-left p-2' }, 'What does it'),
            h('th', { className: 'text-left p-2' }, 'Where it goes'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Tell drivers the road is closed'),
            h('td', { className: 'p-2' }, 'Striped Type 1, 2 or 3 barricades with a "Road Closed" sign'),
            h('td', { className: 'p-2' }, 'Each end of the closure and every side street'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Make the closure easier to see'),
            h('td', { className: 'p-2' }, '28 inch cones with reflective collars'),
            h('td', { className: 'p-2' }, 'In front of the barricades'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Guide people on foot'),
            h('td', { className: 'p-2' }, 'Interlocking steel crowd control barricades'),
            h('td', { className: 'p-2' }, 'Stage front, entrances, food lines'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Add weight at a vehicle approach'),
            h('td', { className: 'p-2' }, 'Water-filled barriers, if your police or fire department asks for them'),
            h('td', { className: 'p-2' }, 'Where the approved plan shows them'),
          ),
        ),
      ),
    ),

    h('h2', null, 'Step 1: Ask the town, and ask early'),
    h(
      'p',
      null,
      'There is no single statewide form in New Jersey. Each town sets its own rules, and the lead times are longer than most people expect:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        source('https://www.somervillenj.org/apply-for-a-block-party-road-closure', 'Somerville'),
        ' suggests applying at least 2 weeks ahead. The permit is free, and the borough drops off the barricades for you to place and remove.',
      ),
      h(
        'li',
        null,
        source('https://www.nutleynj.org/media/Forms-Permits-Applications/Police%20Department/Block%20Party%20Application.pdf', 'Nutley'),
        ' wants the application at least 2 weeks ahead and written notice to residents 3 weeks ahead. Public Works delivers and collects the barricades.',
      ),
      h(
        'li',
        null,
        source('https://www.wyckoffnj.gov/police-department/faq/i-would-have-block-party-what-required-township', 'Wyckoff'),
        ' asks for at least a month, because the Township Committee has to approve the closing.',
      ),
      h(
        'li',
        null,
        source('https://ecode360.com/11374333', 'Stafford Township'),
        ' requires filing at least 30 days ahead, signatures from the affected property owners and a certificate of insurance.',
      ),
    ),
    h(
      'p',
      null,
      'Rules change, so confirm with your clerk or police department before you order anything. Four questions settle most of it:',
    ),
    h(
      'ol',
      null,
      h('li', null, 'Does the town supply barricades, or do I bring my own?'),
      h('li', null, 'Which barricade type and signs does the permit require?'),
      h('li', null, 'How wide does the emergency lane have to be?'),
      h('li', null, 'Is the road ours to close, or does it belong to the county or state?'),
    ),
    h(
      'p',
      null,
      'The last one matters. Stafford, for example, will not authorize a block party on a county or state road at all.',
    ),

    h('h2', null, 'Step 2: Check that you are applying for the right permit'),
    h(
      'p',
      null,
      'A block party permit is usually for neighbors on one street. A church festival or a school fair that invites the public often falls under a special event permit, with more review. ',
      source(
        'https://www.phoenix.gov/administration/departments/streets/requests-services/temporary-requests/block-party-street-closure-request-form/block-party-faq.html',
        'Phoenix',
      ),
      ' draws the line at whether people from outside the neighborhood can attend. ',
      source('https://www.portland.gov/transportation/permitting/portland-streets/learn-about-block-party-permits', 'Portland'),
      ' lets schools and faith-based groups apply for a block party permit, but caps attendance at fewer than 100 people at a time.',
    ),

    h('h2', null, 'Step 3: Count the road barricades'),
    h(
      'p',
      null,
      'Count every place a vehicle could get in: both ends, side streets, and any parking lot that empties onto the block. Then size each opening. Published rules give a useful range:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'San Francisco: '), 'usually 2 to 8 barricades per street, depending on street width and barricade type, with no gap wide enough for a car.'),
      h('li', null, h('strong', null, 'Phoenix block parties: '), 'four Type 1 barricades in total, two at each end, plus a "Street Closed" sign at each end. Add flashers after dark.'),
      h('li', null, h('strong', null, 'Portland: '), 'barricades 3 to 6 feet apart. Type 3 is required if the closure is longer than one block or touches a busy street.'),
    ),
    h(
      'p',
      null,
      'If your permit names Type 3 barricades, do not substitute something else. Our guide to ',
      link('/blog/type-iii-barricade-vs-type-i-type-ii', 'Type 1, Type 2 and Type 3 barricades'),
      ' shows how to tell them apart.',
    ),

    h('h2', null, 'Step 4: Keep a lane open for emergency vehicles'),
    h(
      'p',
      null,
      'A closed street still has to let a fire truck through. Portland requires a 12-foot lane for the full length of the closure. Nutley has you set tables and chairs on one side of the street only, and does not allow inflatables in the road.',
    ),
    h(
      'p',
      null,
      'Put an adult at each barricade who can move it fast. San Francisco requires monitors at all times during a closure. Even where nobody asks for it, it is a sensible rule to copy.',
    ),

    h('h2', null, 'Step 5: Plan the crowd inside the closure'),
    h(
      'p',
      null,
      'A potluck needs no crowd barricades. A stage, a ticketed entrance or a long food line does. Measure each run in feet, divide by the panel length, and round up.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Example: '),
      'a church festival has a 40 ft stage front and two 60 ft food lines. That is 160 ft of line. Worked out run by run with 8.5 ft panels, the stage takes 5 panels and each food line takes 8, for 21 in total. Add 2 spares and order 23.',
    ),
    h(
      'p',
      null,
      'The ',
      link('/tools/barricade-calculator', 'barricade calculator'),
      ' does this for you. For tight corners, or if volunteers will carry the panels, look at the shorter ',
      link('/products/steel-crowd-control-barricade-6-5-ft', '6.5 ft steel barricade'),
      '. For long straight runs, the ',
      link('/products/steel-crowd-control-barricade-8-5-ft', '8.5 ft barricade'),
      ' covers the same distance with fewer pieces.',
    ),

    h('h2', null, 'Borrow, rent or buy?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Borrow '), 'if your town supplies road barricades, as Somerville and Nutley do. Do not buy what comes with the permit.'),
      h('li', null, h('strong', null, 'Rent '), 'for a one-time event. We do not rent, so look for a local event or traffic rental company.'),
      h('li', null, h('strong', null, 'Buy '), 'if you run the same festival, game days or street fair every year and have a dry corner to stack panels in.'),
    ),

    h('h2', null, 'What to send for a quote'),
    h(
      'p',
      null,
      'Send the event date, delivery ZIP code, the length of each run and a copy of the permit or site plan. Mention any delivery window and whether there is a forklift on site. We will come back with panel sizes, quantities and a delivered quote.',
    ),
  ),
  faqs: [
    {
      q: 'Can I use bike rack barricades to close a street?',
      a: 'Usually not. Bike rack or crowd control barricades are made to guide pedestrians. San Francisco specifically bars event organizers from closing streets with them. Use the striped road barricades and signs named in your permit.',
    },
    {
      q: 'How many barricades do I need to close a street?',
      a: 'It depends on street width and local rules. San Francisco says 2 to 8 per street, and Phoenix asks for two at each end of a block party. Count every entry point, including side streets, and leave no gap a car could fit through.',
    },
    {
      q: 'Does the town provide barricades for a block party?',
      a: 'Some do. Somerville and Nutley in New Jersey both deliver them once the closure is approved. Phoenix and Portland do not, so the host has to supply them. Ask before you order.',
    },
    {
      q: 'How far ahead should I apply for a street closure in New Jersey?',
      a: 'Allow at least a month. Somerville and Nutley ask for 2 weeks, while Wyckoff asks for a month and Stafford Township requires 30 days. Large public events can take longer.',
    },
  ],
  relatedProducts: [
    { label: 'Crowd control barricades', path: '/crowd-control-barricades' },
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Event crowd control', path: '/solutions/event-crowd-control' },
    { label: 'Schools and campuses', path: '/solutions/schools-and-campuses' },
  ],
  relatedArticles: ['road-closed-barricade-guide', 'bike-rack-barricades-events-guide', 'parade-barricades-guide'],
}
