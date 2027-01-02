import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: event crews, venues, towns and facilities choosing or replacing steel crowd panels.
 * Question: flat feet or bridge feet, which barricade base is right?
 * Sources checked 2027-01-01: 2010 ADA Standards 302, 303 and 403.5 (US Access Board), MUTCD 11th edition with Revision 1, 6K.02 and 6K.07.
 * Foot widths and the large and small bridge pair come from two published supplier pages; surface advice agrees across five.
 */
export const articleBarricadeFeetFlatOrBridge: Article = {
  slug: 'barricade-feet-flat-or-bridge',
  title: 'Flat Feet or Bridge Feet: Which Barricade Base Is Right?',
  excerpt:
    'Flat feet for level pavement and floors where people walk beside the line. Bridge feet for grass, gravel and cable runs. How to choose by surface, keep a sidewalk clear and order feet that fit.',
  metaDescription:
    'Flat or bridge barricade feet? Choose by surface: flat for pavement and indoor floors, bridge for grass and uneven ground. Widths, sidewalk space and fit.',
  primaryKeyword: 'barricade feet',
  secondaryKeywords: [
    'barricade bridge feet',
    'flat feet barricade',
    'barricade base',
    'crowd control barrier feet',
    'replacement barricade feet',
  ],
  targetVolume: 50,
  datePublished: '2027-01-01',
  readMinutes: 5,
  heroImage: '/photos/blog/barricade-feet-flat-or-bridge.webp',
  heroAlt: 'Row of red metal barriers on a paved walk, with their wide tube bases resting on the ground',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Choose ',
      h('strong', null, 'flat feet for level pavement and indoor floors'),
      ', mainly where people walk right beside the line. Choose ',
      h('strong', null, 'bridge feet for grass, gravel, broken pavement and cable runs.'),
      ' If your events use both surfaces, pick panels with removable feet, or keep a set of each.',
    ),
    h(
      'p',
      null,
      'This guide covers steel crowd panels, also called bike rack barricades. They guide people on foot. Neither foot style makes them able to stop a vehicle.',
    ),

    h('h2', null, 'What is the difference?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Flat feet '), 'are steel plates that lie on the ground under each end of the panel. Some have bolt holes or rubber pads.'),
      h('li', null, h('strong', null, 'Bridge feet '), 'are bent steel tubes. They arch up in the middle and touch the ground at two points, so a bump or a cable can sit underneath.'),
    ),
    table(
      ['', 'Flat feet', 'Bridge feet'],
      [
        ['Level pavement and floors', 'Good fit', 'Works, but there is a raised bar to step around'],
        ['Grass, gravel, rough ground', 'Can rock or tilt', 'Good fit'],
        ['People walking beside the line', 'Better choice', 'Easier to catch a toe on'],
        ['Cable across the line', 'Plate would sit on it', 'Can straddle a small cable'],
        ['Corners and angles', 'Check that the plates do not clash', 'Some makers pair a large and a small foot so they overlap'],
        ['Finished indoor floors', 'Ask for rubber pads', 'Tube ends can mark the floor'],
      ],
    ),

    h('h2', null, 'Are bridge feet wider than flat feet?'),
    h(
      'p',
      null,
      'Often by less than people expect. One supplier lists the same panel at 26 in wide with flat feet and 26.5 in with bridge feet. Another lists flat feet at 23.5 in, and a bridge set with one foot a little over 26 in and the other 19.5 in.',
    ),
    h(
      'p',
      null,
      'So the real difference is usually shape, not width. A plate is low. A bridge foot has a bar raised off the ground, which is what catches a toe. Ask for both the width and the height of the foot on the exact model.',
    ),

    h('h2', null, 'How do you choose by location?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Sidewalks and plazas: '), 'flat feet. People pass close to the line.'),
      h('li', null, h('strong', null, 'Entrances and queues: '), 'flat feet, because people stand and shuffle with their eyes on the door.'),
      h('li', null, h('strong', null, 'Paved parade and race routes: '), 'flat feet on the spectator side of a busy street.'),
      h('li', null, h('strong', null, 'Fields and fairgrounds: '), 'bridge feet. Walk the line after rain, since any foot can sink into soft ground.'),
      h('li', null, h('strong', null, 'Gyms and lobbies: '), 'flat feet with rubber pads.'),
      h('li', null, h('strong', null, 'A panel that opens as a gate: '), 'ask about a roller foot for the end that moves.'),
    ),
    h(
      'p',
      null,
      'On a slope, neither style fixes the problem. Move the line to level ground if you can, and follow the maker’s instructions. Ask before hanging banners or mesh too, because they catch wind.',
    ),

    h('h2', null, 'How much sidewalk do the feet take up?'),
    h(
      'p',
      null,
      'Measure the clear path from the tip of the foot, not from the frame. A 26 in foot centered under the panel reaches about 13 in to each side.',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Accessible routes need ', link('https://www.access-board.gov/ada/guides/chapter-4-accessible-routes/', 'at least 36 in of clear width'), ', with a 60 by 60 in passing space every 200 ft.'),
      h('li', null, 'Under the ADA Standards, a change in level of ', link('https://www.access-board.gov/ada/chapter/ch03/', 'more than 1/2 in has to be ramped'), '. Keep feet of either style out of the accessible route.'),
      h('li', null, 'Around street work, the national traffic manual says devices ', link('https://mutcd.fhwa.dot.gov/pdfs/11th_Editionr1/part6r1.pdf', 'should not intrude into the usable width of the sidewalk'), '.'),
    ),
    h(
      'p',
      null,
      'If work closes or reroutes a sidewalk, a plain crowd panel may not be enough. The manual calls for devices that a person using a long cane can detect, with a low continuous plate and a smooth hand rail. Changing the feet does not add those. See ',
      link('/blog/accessible-pedestrian-detour-sidewalk-work', 'how to keep a pedestrian detour accessible'),
      ', and check the traffic control plan.',
    ),

    h('h2', null, 'Worked example: one event, two surfaces'),
    h('p', null, 'A town festival needs 200 ft of line on a paved street and 120 ft across a lawn. It uses 8 ft panels.'),
    table(
      ['Section', 'How it was worked out', 'Panels'],
      [
        ['Street', '200 divided by 8', '25 with flat feet'],
        ['Lawn', '120 divided by 8', '15 with bridge feet'],
        ['Total', '25 plus 15', '40, plus spares'],
      ],
    ),
    h(
      'p',
      null,
      'Part of the line runs along a 9 ft sidewalk, which is 108 in wide. The frames stand 30 in from the curb. That leaves 78 in on the walking side. Take off 13 in for the foot, and the clear path is 65 in. Measuring to the frame would have overstated it by more than a foot.',
    ),
    h(
      'p',
      null,
      'The ',
      link('/tools/barricade-calculator', 'barricade calculator'),
      ' does the panel count for any length.',
    ),

    h('h2', null, 'Removable or welded feet?'),
    h(
      'p',
      null,
      'Flat and bridge describe the shape. Removable and welded describe how the foot is attached. They are separate choices.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Removable feet '), 'let you replace a bent one, change styles on some models and stack panels flatter. Bolts can loosen or go missing, so keep spares.'),
      h('li', null, h('strong', null, 'Welded feet '), 'have no parts to lose and nothing to assemble. A badly bent foot means repairing the whole panel, and stacks take more room.'),
    ),
    h(
      'p',
      null,
      'See ',
      link('/blog/steel-barricade-storage', 'how to store, stack and move steel barricades'),
      ' for what that means in a yard or on a truck.',
    ),

    h('h2', null, 'How do you order feet for panels you already own?'),
    h('p', null, 'Feet are not always interchangeable between makers. Gather these before you ask:'),
    h(
      'ol',
      null,
      h('li', null, 'The maker and model, if there is a label.'),
      h('li', null, 'The outside diameter of the frame tube where the foot attaches.'),
      h('li', null, 'The size, height and spacing of the bolt holes.'),
      h('li', null, 'Whether the two ends differ. Some panels use a different foot at each end.'),
      h('li', null, 'Photos of both ends with a tape measure in the picture.'),
    ),
    h(
      'p',
      null,
      'Try one pair before ordering for the whole fleet. Put the surface, the foot style and the quantity in the ',
      link('#quote', 'quote form'),
      ', with any measurements in the notes. For a street event, ',
      link('/blog/street-closure-for-event-barricades', 'how to close a street for an event'),
      ' covers the layout and permits.',
    ),
  ),
  faqs: [
    {
      q: 'Are flat feet or bridge feet better for barricades?',
      a: 'It depends on the ground. Flat feet suit level pavement and indoor floors where people walk beside the line. Bridge feet suit grass, gravel and uneven ground.',
    },
    {
      q: 'Can you use flat feet on grass?',
      a: 'On firm, level turf they can work. On soft or uneven ground the plates can rock or tilt, so bridge feet are the usual choice. Check the line again after rain.',
    },
    {
      q: 'Are barricade feet a trip hazard?',
      a: 'Any foot can be. Flat feet sit lower, so they are the usual choice beside a walkway. Keep feet of either style out of the accessible route, and measure the clear path from the tip of the foot.',
    },
    {
      q: 'Can you swap flat feet for bridge feet?',
      a: 'On some panels with removable feet, yes. Bolt holes and tube sizes differ between makers, so confirm the fit with one pair first. Welded feet cannot be swapped.',
    },
  ],
  relatedProducts: [
    { label: '7 ft barricade with bridge feet', path: '/products/steel-crowd-control-barricade-7-ft-bridge-feet' },
    { label: '6.5 ft barricade with flat feet', path: '/products/steel-crowd-control-barricade-6-5-ft' },
    { label: 'Crowd control barricades', path: '/crowd-control-barricades' },
  ],
  relatedArticles: ['event-queue-line-barricade-layout', 'steel-barricade-storage', 'event-barricades-buying-guide'],
}
