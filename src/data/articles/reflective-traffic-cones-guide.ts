import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "reflective traffic cones" (~500/mo, High comp, $10.99 bid).
 * Pillar guide on cone reflectivity — the spec most buyers ignore until
 * they fail a nighttime inspection. Covers ASTM sheeting types, MUTCD
 * collar geometry, and what to actually buy.
 */
export const articleReflectiveTrafficConesGuide: Article = {
  slug: 'reflective-traffic-cones-guide',
  title: 'Reflective Traffic Cones: ASTM Sheeting Grades, Collar Specs, and Nighttime Inspection',
  excerpt:
    'Most "traffic cones" sold at hardware stores are not set up for nighttime road work. Many are too short, or the reflective bands are the wrong size or missing. Here is what reflective actually means on a cone.',
  metaDescription:
    'Reflective traffic cones explained — ASTM Type IV vs Engineer Grade sheeting, collar geometry per MUTCD, and what to specify for nighttime road work.',
  primaryKeyword: 'reflective traffic cones',
  secondaryKeywords: [
    'reflective cones',
    'retroreflective tape',
    'high visibility traffic cones',
    'nighttime traffic cones',
    'traffic cone reflective collar',
    'ASTM Type IV traffic cones',
  ],
  targetVolume: 500,
  datePublished: '2026-05-12',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/reflective-traffic-cones-guide.webp',
  heroAlt: 'Orange cones with wide white bands lined up on a street',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'For nighttime road work, the MUTCD calls for a cone at least 28 inches tall that is retroreflective or lighted.'),
      ' On a 28" to 36" cone, that means a 6" white band 3–4" from the top and a 4" white band about 2" below the first. ',
      'Cones over 36" use alternating orange and white stripes, 4" to 6" wide, at least two of each. ',
      'These rules are in MUTCD Section 6K.03 of the 11th edition. The section does not name a sheeting grade; that comes from the project spec. ',
      'Below: the sheeting grades that matter, the collar geometry, and what to specify when you order.',
    ),

    h('h2', null, 'Why reflectivity matters more than people think'),
    h(
      'p',
      null,
      'At night a driver sees what the headlights light up and send back. A plain cone sends little of that light back to the driver, so it shows up late. A cone with retroreflective bands sends much more of it back, so the driver has more time to react.',
    ),
    h(
      'p',
      null,
      'Clean, undamaged bands matter as much as the grade. Dirt, scuffs, and peeling edges all cut the light that comes back.',
    ),

    h('h2', null, 'ASTM sheeting types'),
    h(
      'p',
      null,
      'Reflective sheeting on a cone follows ASTM D4956. The MUTCD cone section does not name a type, so match the project spec. Five types show up in catalogs:',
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
            h('th', { className: 'text-left p-2 border-b' }, 'ASTM type'),
            h('th', { className: 'text-left p-2 border-b' }, 'Common name'),
            h('th', { className: 'text-left p-2 border-b' }, 'Brightness (cd/lx)'),
            h('th', { className: 'text-left p-2 border-b' }, 'Acceptable use'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Type I'), h('td', { className: 'p-2' }, 'Engineer Grade'), h('td', { className: 'p-2' }, '~70'), h('td', { className: 'p-2' }, 'Lowest grade; common on low-cost cones')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type III'), h('td', { className: 'p-2' }, 'High-Intensity Beaded'), h('td', { className: 'p-2' }, '~250'), h('td', { className: 'p-2' }, 'Named in some project specs')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type IV'), h('td', { className: 'p-2' }, 'High-Intensity Prismatic'), h('td', { className: 'p-2' }, '~250'), h('td', { className: 'p-2' }, 'A common choice for road cones')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type IX'), h('td', { className: 'p-2' }, 'Very-High-Intensity Prismatic'), h('td', { className: 'p-2' }, '~500'), h('td', { className: 'p-2' }, 'Where the spec asks for a brighter grade')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type XI'), h('td', { className: 'p-2' }, 'Diamond Grade'), h('td', { className: 'p-2' }, '~700+'), h('td', { className: 'p-2' }, 'Where the spec asks for it; mostly used on signs')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'For most contractor work, ',
      h('strong', null, 'Type IV is usually the right answer'),
      '. Type III still ships in older inventory; Type IX/XI is overkill for a municipal cone that will be on the road for an afternoon.',
    ),

    h('h2', null, 'Collar geometry'),
    h(
      'p',
      null,
      'For night use, MUTCD Section 6K.03 specifies band widths and positions by cone height:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '28" to 36" cones:'), ' One 6" white band 3–4" from the top, plus one 4" white band about 2" below the first.'),
      h('li', null, h('strong', null, 'Cones over 36":'), ' Alternating orange and white stripes, 4" to 6" wide, at least two of each color.'),
      h('li', null, h('strong', null, 'Channelizer drums (Section 6K.06):'), ' At least two orange and two white stripes, with the top stripe orange.'),
    ),
    h(
      'p',
      null,
      'Cheap import cones often ship with a single 3" collar — similar at a glance, but narrower than the MUTCD night layout. If a quote line item does not specify collar width, ask. The band sizes decide whether a 28" to 36" cone meets the night rule.',
    ),

    h('h2', null, 'What "retroreflective" actually means'),
    h(
      'p',
      null,
      'Retroreflective sheeting bounces light back along the path it came from — so a vehicle\'s headlight returns light to that same vehicle\'s driver, not to a pedestrian standing off to the side. The mechanism is either glass beads (Types I–III) or microprismatic cube corners (Types IV+). Prismatic types are brighter, more durable, and more expensive.',
    ),
    h(
      'p',
      null,
      'Reflective collars lose brightness with sun, dirt and wear. Cones in active fleet rotation should be inspected annually — fade and dirt are gradual. A quick gut check: shine a flashlight at the collar from 30 ft. If the return is clearly dimmer than a known-fresh cone, retire it from nighttime use.',
    ),

    h('h2', null, 'What to specify when you order'),
    h(
      'p',
      null,
      'For 28" cones, ask for a rubber base (about 7 lb in total) and 6" and 4" white bands. For 36" cones, ask for a 10–12 lb cone and the same two bands. Cone weight is a practical choice; the MUTCD sets no number. Single-collar cones cost less and have a place in daytime work, but they do not match the night layout for 28" to 36" cones.',
    ),
    h(
      'p',
      null,
      'Custom-stenciled reflective cones (company name, phone) cost more per cone than plain ones. Worth it on owned fleet because cones in plain orange tend to disappear from job sites.',
    ),

    h('h2', null, 'Common buying mistakes'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Buying by photo, not spec sheet.'), ' Two cones look identical in product photos; one has Engineer Grade sheeting and one has Type IV. Always demand the ASTM spec.'),
      h('li', null, h('strong', null, 'Single-collar cones for road work.'), ' For night use, 28" to 36" cones need the 6" and 4" bands. By day the MUTCD does not require bands.'),
      h('li', null, h('strong', null, 'Reflective tape "added later" to non-reflective cones.'), ' The bond fails inside one cleaning cycle. Buy molded-collar cones from the factory.'),
      h('li', null, h('strong', null, 'Buying short cones for fast roads.'), ' The MUTCD minimum is 28" on high-speed roads and at night. Many crews step up to 36" on highways for visibility, but the MUTCD does not require it.'),
    ),

    h('h2', null, 'How many reflective cones do you need'),
    h(
      'p',
      null,
      'For general contractor work, a baseline kit might be:',
    ),
    h(
      'ul',
      null,
      h('li', null, '24× 28" Type IV double-collar cones (workhorse fleet)'),
      h('li', null, '12× 36" Type IV double-collar cones (high-speed and nighttime jobs)'),
      h('li', null, '6× 18" cones for parking-lot setups'),
      h('li', null, 'A spare 6-pack of each size for damaged-cone replacement'),
    ),
    h(
      'p',
      null,
      'For a sizing calculation by job, see ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'How Many Cones Do You Actually Need for a Lane Closure'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'What sheeting grade do I need for nighttime traffic cones?',
      a: 'The MUTCD says night cones must be retroreflective or lighted, but the cone section does not name an ASTM type. The project or state spec may. ASTM Type IV (High-Intensity Prismatic) is a common choice for road cones. Check the spec before you order.',
    },
    {
      q: 'How many reflective collars does a traffic cone need?',
      a: 'For night use, two on a 28" to 36" cone: a 6" white band 3–4" from the top, plus a 4" white band about 2" below it (MUTCD Section 6K.03, 11th edition). Cones used only by day do not need bands.',
    },
    {
      q: 'How long do reflective collars last on a traffic cone?',
      a: 'It depends on sun, dirt and wear, so check the sheeting rather than the date. Look at it at least once a year with a flashlight from 30 ft and compare it to a fresh cone. If the return is clearly dimmer, rotate the old cone to daytime-only or recycle it.',
    },
    {
      q: 'Can I add reflective tape to a non-reflective cone?',
      a: 'Not reliably. Aftermarket adhesive tape bonds to PVC cone bodies for one or two cleaning cycles, then peels. The bands also have to be the right width and in the right place. If you are planning to use a cone after dark, buy it with the collars already installed.',
    },
    {
      q: 'What is the difference between reflective and retroreflective?',
      a: 'In casual use they are interchangeable. Technically, "retroreflective" means the light is bounced back along the path it came from — so a headlight beam returns to that vehicle\'s driver. All cone sheeting is retroreflective in this sense. A simple mirror is reflective but not retroreflective.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'traffic-cones-buying-guide',
    'how-many-cones-for-lane-closure',
    'orange-cones-explained',
  ],
}
