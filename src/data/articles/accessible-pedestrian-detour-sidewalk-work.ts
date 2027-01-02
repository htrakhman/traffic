import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

const MUTCD6 = 'https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/part6r1.pdf'
const PROWAG_TECH = 'https://www.access-board.gov/prowag/technical.html'

/**
 * ICP: contractors, utility crews and public works closing a sidewalk.
 * Question: how do I keep a pedestrian detour accessible around sidewalk work?
 * Sources read 2027-01-02: MUTCD 11th edition with Revision 1, 6C.02, 6C.03, 6G.10, 6K.02, 6M.04 and figures 6P-28 and 6P-29;
 * US Access Board PROWAG R204, R302, R303 and R304, and its adoption history.
 */
export const articleAccessiblePedestrianDetourSidewalkWork: Article = {
  slug: 'accessible-pedestrian-detour-sidewalk-work',
  title: 'How to Keep a Pedestrian Detour Accessible at Sidewalk Work',
  excerpt:
    'Block the full sidewalk with a barrier a cane can find, then give people a firm, ramped path at least 48 in wide. Widths, panel heights, signs and a worked example for contractors.',
  metaDescription:
    'Accessible pedestrian detour around sidewalk work: path width, ramps, cane-detectable barricades, sign placement and a worked example with panel counts.',
  primaryKeyword: 'ada pedestrian barricades',
  secondaryKeywords: [
    'pedestrian detour',
    'pedestrian detour signs',
    'sidewalk closed barricade',
    'sidewalk barricade',
    'temporary pedestrian barricades',
  ],
  targetVolume: 50,
  datePublished: '2027-01-02',
  readMinutes: 6,
  heroImage: '/photos/blog/accessible-pedestrian-detour-sidewalk-work.webp',
  heroAlt: 'Striped barricades and a walking person sign closing off a paved sidewalk beside a street',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Close the ',
      h('strong', null, 'full width of the sidewalk with a barrier a cane can detect'),
      '. Then give people a ',
      h('strong', null, 'firm, smooth path at least 48 in wide'),
      ', with a ramp at every curb and a continuous edge to follow. Put signs where people can still choose another way, not only at the hole.',
    ),
    h(
      'p',
      null,
      'This guide follows Part 6 of the national traffic manual (MUTCD) and the federal guidelines for public sidewalks, known as PROWAG. Your permit and traffic control plan set the final layout.',
    ),

    h('h2', null, 'Do you have to provide a detour?'),
    h(
      'p',
      null,
      'If the work affects people on foot, the MUTCD says ',
      link(MUTCD6, 'adequate pedestrian access and walkways shall be provided'),
      '. The temporary route also has to be detectable and include accessibility features consistent with the sidewalk it replaces. So if the old sidewalk had curb ramps, the detour needs them too.',
    ),
    h('p', null, 'There is some room for small or difficult jobs:'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Short jobs with a crew present. '), 'A separate route may not be needed if work can stop and people can get through. Crew members can hold people briefly and help them past.'),
      h('li', null, h('strong', null, 'No workable route. '), 'The manual allows another means, such as a shuttle around the site or a person assigned to assist.'),
    ),
    h('p', null, 'Parking trucks or storing material is not a reason to cut off or move a walking route.'),

    h('h2', null, 'Which route should you choose?'),
    h('p', null, 'People do not like to walk back or go out of their way. Try these in order:'),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'Keep part of the sidewalk open '), 'if enough clear width is left.'),
      h('li', null, h('strong', null, 'Build a temporary walkway beside the work, '), 'often in the parking lane.'),
      h('li', null, h('strong', null, 'Send people to the other side of the street. '), 'Do this at an intersection, where there are crossings and ramps, rather than in the middle of the block.'),
    ),
    h(
      'p',
      null,
      'A walkway in the street puts people closer to traffic. If a vehicle could enter the path, the manual says to reroute people or install a temporary traffic barrier. Plastic pedestrian panels are not that barrier. This is a decision for whoever designs the traffic control plan.',
    ),

    h('h2', null, 'What size does the path need to be?'),
    table(
      ['Part of the route', 'Figure to work from', 'Source'],
      [
        ['Width', 'Match the old sidewalk if practical; 48 in clear at least', 'MUTCD, PROWAG'],
        ['Passing space', 'If under 60 in wide, a 60 x 60 in space at least every 200 ft', 'MUTCD, PROWAG'],
        ['Ramp slope', '1:12 or flatter, slip-resistant', 'MUTCD'],
        ['Ramp landing', '48 x 48 in or larger, cross slope 2% or less', 'MUTCD'],
        ['Surface', 'Firm, stable and slip-resistant; no tripping edges', 'PROWAG'],
        ['Signs below 7 ft', 'Stick out no more than 4 in into the path', 'MUTCD'],
      ],
    ),
    h(
      'p',
      null,
      'The 48 in does not include the curb. If the detour uses an existing path, ',
      link(PROWAG_TECH, 'PROWAG asks for at least the width of the path that was closed'),
      '. Loose gravel, mud and hoses across the route all work against a good detour, even when the width is right.',
    ),

    h('h2', null, 'What makes a barricade detectable by cane?'),
    h(
      'p',
      null,
      'A long cane sweeps close to the ground. It can pass under a board on open legs, like the barricades in the photo above. A pedestrian channelizing device has two continuous parts instead: a low plate for the cane and a smooth top edge for the hand.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Bottom of the plate: '), 'no more than 2 in above the walkway.'),
      h('li', null, h('strong', null, 'Top of the plate: '), 'at least 8 in above the walkway.'),
      h('li', null, h('strong', null, 'Hand edge: '), '32 to 38 in above the walkway, smooth on top.'),
      h('li', null, h('strong', null, 'Alignment: '), 'plate and hand edge in the same vertical plane.'),
      h('li', null, h('strong', null, 'Gaps between linked panels: '), 'no more than 1 in.'),
    ),
    h(
      'p',
      null,
      'Panels exposed to traffic must also be crashworthy, so ask the maker for that paperwork. Tape, rope and plastic chain do not count, because a cane cannot follow them. Separate cones do not either. Chain link fence can work if it has a continuous detectable edge along the bottom.',
    ),

    h('h2', null, 'Where do the signs go?'),
    table(
      ['Sign', 'Where it goes'],
      [
        ['SIDEWALK CLOSED', 'At the start of the closed section and at the intersections before it'],
        ['SIDEWALK CLOSED, USE OTHER SIDE', 'At the start of the closure, when there is a sidewalk across the street'],
        ['SIDEWALK CLOSED AHEAD, CROSS HERE', 'Before the closure, where people can still cross or turn'],
        ['Pedestrian detour with arrow', 'Along the route people should follow'],
      ],
    ),
    h(
      'p',
      null,
      'A printed sign does not help someone who cannot see it. The MUTCD requires audible information devices with SIDEWALK CLOSED, CROSS HERE signs, and where a midblock closure or a moved crosswalk would leave people with vision disabilities without enough information. Signs are usually mounted on the detectable barricade itself.',
    ),

    h('h2', null, 'Worked example: 120 ft of closed sidewalk'),
    h(
      'p',
      null,
      'A utility crew closes 120 ft of a 6 ft wide sidewalk. The plan puts a temporary walkway in an 8 ft parking lane. The curb is 6 in high, and the panels are 74 in long.',
    ),
    table(
      ['Item', 'How it was worked out', 'Result'],
      [
        ['Close both ends', '6 ft is 72 in, so one 74 in panel covers it', '2 panels'],
        ['Edge along the work', '120 ft is 1,440 in, divided by 74 and rounded up', '20 panels'],
        ['Ramp length', '6 in of rise at 1:12', '72 in, or 6 ft, at each end'],
        ['Path width', '96 in lane, less 24 in of barrier and 12 in of panel feet', '60 in clear'],
      ],
    ),
    h(
      'p',
      null,
      'That is 22 panels plus spares, two ramps with landings, and signs at both nearest crossings. The 24 in and 12 in are assumed here, so measure your own equipment. At 60 in clear, no extra passing spaces are needed. The traffic side still needs its own edge or barrier, as the plan specifies.',
    ),
    h(
      'p',
      null,
      'If you are pricing a similar job, put the closed length, sidewalk width and curb height in the ',
      link('#quote', 'quote form'),
      '.',
    ),

    h('h2', null, 'What should you check each day?'),
    h(
      'ul',
      null,
      h('li', null, 'Walk the whole route in both directions, from one crossing to the other.'),
      h('li', null, 'Measure the narrowest point, from the tip of any foot or base.'),
      h('li', null, 'Push on the panels. Links should be closed and the line should not shift.'),
      h('li', null, 'Clear mud, standing water, ice, hoses and parked equipment.'),
      h('li', null, 'Check that the path to any bus stop is still open.'),
      h('li', null, 'Look again after dark, and after every change in the work area.'),
    ),

    h('h2', null, 'Is PROWAG the law?'),
    h(
      'p',
      null,
      'It depends on the job. The US Access Board published the final guidelines in 2023. The ',
      link('https://www.access-board.gov/prowag/', 'General Services Administration adopted them in 2024'),
      ' for federal facilities, and the US Department of Transportation adopted them that year for new and altered transit stops. Your state or town may use them as well. Ask the office that issues your permit which standard it applies.',
    ),
    h(
      'p',
      null,
      'For choosing equipment, see ',
      link('/blog/pedestrian-barriers-guide', 'types of pedestrian barriers'),
      ' and the full list for ',
      link('/uses/sidewalk-and-street-closures', 'closing a sidewalk or street'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'How wide does a temporary pedestrian path need to be?',
      a: 'Match the closed sidewalk if practical, and keep at least 48 in clear. Where the path is under 60 in wide, add a 60 by 60 in passing space at least every 200 ft.',
    },
    {
      q: 'Can you use caution tape or cones to close a sidewalk?',
      a: 'Not on their own. The MUTCD calls for a barrier that a person using a long cane can detect, placed across the full width of the closed sidewalk. Tape, rope, plastic chain and separate cones are not detectable.',
    },
    {
      q: 'What makes a pedestrian barricade ADA compliant?',
      a: 'People usually mean a cane-detectable panel. The MUTCD calls for a continuous plate from no more than 2 in to at least 8 in above the walkway, and a smooth hand edge 32 to 38 in high. The whole route matters too, including width, surface and ramps.',
    },
    {
      q: 'Does a sidewalk detour need curb ramps?',
      a: 'Yes, where the route crosses a curb. Temporary ramps need a slope of 1:12 or flatter, a slip-resistant surface and a landing of at least 48 by 48 in. A 6 in curb needs a ramp about 6 ft long.',
    },
  ],
  relatedProducts: [
    { label: 'Pedestrian barricade panels', path: '/products/pedestrian-barricade' },
    { label: 'SIDEWALK CLOSED signs', path: '/products/sidewalk-closed-sign' },
    { label: 'Sidewalk and street closures', path: '/uses/sidewalk-and-street-closures' },
  ],
  relatedArticles: ['pedestrian-barriers-guide', 'barricade-feet-flat-or-bridge', 'terminal-construction-area-barricades'],
}
