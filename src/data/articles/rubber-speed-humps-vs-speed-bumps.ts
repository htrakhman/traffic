import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "rubber speed humps" (~5K/mo, High comp, ci=100) — comparison-style
 * "humps vs bumps" article. Sister to rubber-speed-bumps-buying-guide which
 * already covers the bumps side. This page wins the "humps" search and the
 * "what's the difference" SERP at the same time.
 */
export const articleRubberSpeedHumpsVsSpeedBumps: Article = {
  slug: 'rubber-speed-humps-vs-speed-bumps',
  title: 'Rubber Speed Humps vs. Speed Bumps: Which One You Actually Need',
  excerpt:
    'Speed humps and speed bumps look similar but slow traffic at different speeds and feel completely different to drivers. Here is the engineering difference, where each one belongs, and what to spec for a parking lot or private road.',
  metaDescription:
    'Rubber speed humps vs speed bumps: profile, target speed, and install. Pick the right one for your lot or road.',
  primaryKeyword: 'rubber speed humps',
  secondaryKeywords: [
    'speed humps vs speed bumps',
    'rubber speed bumps',
    'speed humps for sale',
    'parking lot speed bumps',
    'modular speed humps',
    'driveway speed bumps',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-02',
  dateModified: '2026-12-28',
  readMinutes: 8,
  heroImage: '/photos/blog/rubber-speed-humps-vs-speed-bumps.webp',
  heroAlt: 'Yellow speed humps ahead warning sign',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'A rubber speed bump is about 2 to 2.6 in tall and 12 in front to back. It brings cars close to walking pace in parking lots, alleys and private drives.'),
      ' A street speed hump is 3 to 4 in tall and about 12 ft front to back, which slows drivers to about 15-20 mph without a hard jolt. Bolt-down rubber humps are often shorter, commonly about 3 ft. Humps are used on residential streets, longer driveways, and any roadway where you want traffic-calming without forcing a near-stop. They are not interchangeable. Picking the wrong one brings complaints and can scrape low cars. Below is the side-by-side breakdown.',
    ),

    h('h2', null, 'The single most important difference: target speed'),
    h(
      'p',
      null,
      'Speed bumps and speed humps are not the same shape, and that difference is what changes how traffic responds. The geometry is engineered around a target speed:',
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
            null,
            h('th', { className: 'text-left p-2 border-b' }, 'Spec'),
            h('th', { className: 'text-left p-2 border-b' }, 'Rubber speed bump'),
            h('th', { className: 'text-left p-2 border-b' }, 'Rubber speed hump'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Height'), h('td', { className: 'p-2' }, 'About 2 to 2.6 in'), h('td', { className: 'p-2' }, '2 to 3 in for rubber units; 3 to 4 in for paved street humps')),
          h('tr', null, h('td', { className: 'p-2' }, 'Front to back'), h('td', { className: 'p-2' }, 'About 12 in'), h('td', { className: 'p-2' }, 'About 3 ft for common rubber units; about 12 ft for paved street humps')),
          h('tr', null, h('td', { className: 'p-2' }, 'Target speed'), h('td', { className: 'p-2' }, '2-5 mph'), h('td', { className: 'p-2' }, '15-20 mph')),
          h('tr', null, h('td', { className: 'p-2' }, 'Driver feel'), h('td', { className: 'p-2' }, 'Sharp jolt'), h('td', { className: 'p-2' }, 'Gentle rise and fall')),
          h('tr', null, h('td', { className: 'p-2' }, 'Best location'), h('td', { className: 'p-2' }, 'Parking lot, alley, drive-thru'), h('td', { className: 'p-2' }, 'Residential street, longer private road')),
          h('tr', null, h('td', { className: 'p-2' }, 'Vehicle damage risk'), h('td', { className: 'p-2' }, 'Higher (low cars, motorcycles)'), h('td', { className: 'p-2' }, 'Low')),
          h('tr', null, h('td', { className: 'p-2' }, 'Emergency vehicle impact'), h('td', { className: 'p-2' }, 'Significant slowdown'), h('td', { className: 'p-2' }, 'Minor slowdown')),
        ),
      ),
    ),

    h('h2', null, 'Speed bumps — the parking-lot tool'),
    h(
      'p',
      null,
      'A rubber speed bump is short and steep. Because it is only about 12 in front to back, anyone who takes it fast gets a sharp jolt. That is the point: drivers slow to near walking pace.',
    ),
    h(
      'p',
      null,
      'Use bumps for:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Parking lots (apartment complex, retail, school)'),
      h('li', null, 'Alleys and rear-of-building delivery routes'),
      h('li', null, 'Drive-thru exits and entrance lines'),
      h('li', null, 'Garage entrances and driveways under 200 ft'),
      h('li', null, 'Loading docks and warehouse aisles'),
      h('li', null, 'Mobile-home parks and gated communities'),
    ),
    h(
      'p',
      null,
      'Do NOT use bumps on:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Public residential streets (most municipalities ban them — too rough on emergency vehicles)'),
      h('li', null, 'Roads with regular bus or fire-truck traffic'),
      h('li', null, 'Steep grades (water pools at the upstream side and freezes in winter)'),
      h('li', null, 'Roads where motorcycles and low-clearance sports cars travel'),
    ),
    h(
      'p',
      null,
      'For full install, sizing, and bolt-pattern detail, see the ',
      h('a', { href: '/blog/rubber-speed-bumps-buying-guide' }, 'rubber speed bumps buying guide'),
      '.',
    ),

    h('h2', null, 'Speed humps — the residential traffic-calming tool'),
    h(
      'p',
      null,
      'A speed hump is much longer in the travel direction. Paved street humps are typically about 12 ft, and bolt-down rubber units are commonly about 3 ft, with larger modular ones up to about 7 ft. The driver feels a rise and fall instead of a jolt, so the ride is mild at 15-20 mph and gets uncomfortable faster than that.',
    ),
    h(
      'p',
      null,
      'That gentler profile is why municipalities use humps on residential streets where bumps are banned. Both slow fire trucks and ambulances, so ask the fire official before you install either one on a fire lane or access road. The model fire code does not allow traffic calming devices there without approval.',
    ),
    h(
      'p',
      null,
      'Use humps for:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Residential streets where municipal traffic-calming is approved'),
      h('li', null, 'Long private roads and HOA collector streets'),
      h('li', null, 'School zones and park access roads'),
      h('li', null, 'Hospital and senior-living campuses'),
      h('li', null, 'Industrial-park access roads where 20 mph is the goal'),
    ),

    h('h2', null, 'The sub-types: speed cushions, speed tables, raised crosswalks'),
    h(
      'p',
      null,
      'Once you understand humps vs bumps, three more profiles round out the family. They are all rubber-modular variations on the speed hump:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Speed cushion'), ' — a hump split into segments, with gaps placed so a fire truck\'s wheels can pass on either side. Wide emergency vehicles can straddle it, while cars still have to slow down. Used where municipal calming is wanted but EMS objects to humps.'),
      h('li', null, h('strong', null, 'Speed table'), ' — a flat-topped hump 22 ft wide instead of 14 ft, with a flat plateau in the middle. Even gentler than a hump. Used on bus routes and collector streets where the goal is 25-30 mph, not 15-20.'),
      h('li', null, h('strong', null, 'Raised crosswalk'), ' — a speed table with crosswalk striping on the flat plateau. Slows traffic AND elevates the pedestrian crossing for visibility. Common at school zones and downtown crossings.'),
    ),

    h('h2', null, 'Rubber vs asphalt'),
    h(
      'p',
      null,
      'Asphalt humps and bumps used to be the default — paved permanently into the surface. Modular rubber is popular for four reasons:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Removable.'), ' A crew can unbolt them before plowing season and put them back in spring.'),
      h('li', null, h('strong', null, 'Replaceable.'), ' If a vehicle damages a section, swap the section instead of repaving the whole hump.'),
      h('li', null, h('strong', null, 'Reflective.'), ' Most rubber units have factory-molded yellow and white reflective stripes. Asphalt humps rely on painted markings that have to be repainted as they wear.'),
      h('li', null, h('strong', null, 'Cheaper installed.'), ' A modular rubber hump goes down with a drill and anchors. Asphalt humps need a paving crew.'),
    ),
    h(
      'p',
      null,
      'Rubber units suit parking lots, private roads and places where the layout may change. Asphalt is still common for permanent humps on public streets.',
    ),

    h('h2', null, 'How to install a rubber speed hump (the short version)'),
    h(
      'ol',
      { className: 'list-decimal pl-6 space-y-2' },
      h('li', null, 'Mark the centerline across the road with chalk. Set the hump segments end-to-end across the full lane width.'),
      h('li', null, 'Mark the holes, move the sections, and drill to the size and depth on the maker\'s sheet. Asphalt and concrete need different hardware.'),
      h('li', null, 'Clear the dust, set the fixings and tighten until snug. Overtightening can damage the rubber.'),
      h('li', null, 'Add the end caps, which give the bump tapered ends.'),
      h('li', null, 'Verify the reflective stripes face the direction of approach. Most units are bidirectional but a few are one-way.'),
    ),
    h(
      'p',
      null,
      'Check that nothing rocks when a car rolls over it before you reopen the lane.',
    ),

    h('h2', null, 'What to list on your order'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Rubber speed bumps:'), ' 4 ft and 6 ft sections, about 2 to 2.6 in tall.'),
      h('li', null, h('strong', null, 'Rubber speed hump:'), ' interlocking sections, joined to cross the lane.'),
      h('li', null, h('strong', null, 'Speed cushion:'), ' separate units, set with gaps that emergency vehicles can straddle.'),
      h('li', null, h('strong', null, 'Mounting hardware:'), ' anchors and end caps for each hump.'),
    ),
    h(
      'p',
      null,
      'Include the lane width and the pavement type (asphalt or concrete), since the anchors differ.',
    ),

    h('h2', null, 'Permits and HOA rules — the part most buyers skip'),
    h(
      'p',
      null,
      'On private property (parking lots, driveways, HOA roads) you generally do not need municipal approval to install a rubber speed bump or hump. On any public street, you almost always need a traffic-engineering review and a city or county permit. Many municipalities require some or all of these:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'A formal traffic study or speed/volume measurement showing the calming is justified.'),
      h('li', null, 'A neighbor petition or HOA vote in residential areas.'),
      h('li', null, 'Coordination with the local fire department.'),
      h('li', null, 'Approved hump geometry (some municipalities only allow specific profiles).'),
      h('li', null, 'Advance warning signs (W17-1 SPEED HUMP, which may also read SPEED BUMP) with appropriate spacing.'),
    ),
    h(
      'p',
      null,
      'Do not skip the warning sign step. On a public road, take the sign type and placement distance from the MUTCD and the local agency.',
    ),
  ),
  faqs: [
    {
      q: 'What is the difference between a speed hump and a speed bump?',
      a: 'Length in the direction of travel. A rubber speed bump is about 12 in front to back and brings cars close to walking pace in parking lots. A paved street hump is about 12 ft and slows traffic to about 15-20 mph. Bolt-down rubber humps fall in between, commonly about 3 ft.',
    },
    {
      q: 'Can I install a rubber speed bump on a public road?',
      a: 'Almost never without a permit. Many municipalities prohibit speed bumps on public streets because they slow emergency vehicles too much. Residential streets typically use speed humps or speed cushions instead, and even those require a traffic-engineering review and a city permit.',
    },
    {
      q: 'What parts do I need for a rubber speed hump?',
      a: 'Enough interlocking sections to cross the lane, end caps, and anchors made for your surface. Asphalt and concrete need different hardware. The maker\'s sheet gives the number of fixings per section.',
    },
    {
      q: 'Do speed humps damage cars?',
      a: 'At the speed they are designed for, they should not. Taken too fast, any bump or hump can scrape a low car or unsettle a motorcycle, so use warning signs and keep the markings visible.',
    },
    {
      q: 'Will a rubber speed hump survive snowplows?',
      a: 'Plan to remove it. Makers\' instructions advise taking bumps and humps up when plows are in use, because a blade can catch the edge and pull the anchors. Put them back in spring.',
    },
    {
      q: 'How long do rubber speed humps last?',
      a: 'There is no reliable figure in years, because traffic, plowing, sun and anchoring all matter. Check for sections that rock, loose fixings, cracks and worn stripes, and repair or replace what fails.',
    },
  ],
  relatedProducts: [
    { label: 'Speed Bumps & Humps', path: '/traffic-safety-supplies' },
    { label: 'Parking Blocks', path: '/traffic-safety-supplies' },
    { label: 'Bollards & Chocks', path: '/traffic-safety-supplies' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
  ],
  relatedArticles: [
    'rubber-speed-bumps-buying-guide',
    'parking-cones-buying-guide',
    'temporary-traffic-control-plan-utility-job',
  ],
}
