import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "orange cones" (50K/mo, High comp, ci=100). Definitional + visibility-
 * spec article — answers the implicit question "why are cones orange and what
 * does that mean," then converts on the buying side. Structure is heavier on
 * paragraphs and a single technical table (sheeting/conspicuity) — different
 * from the parking-cones table-heavy commercial guide and from the traffic-cones
 * pillar. AEO lead in the first 100 words.
 */
export const articleOrangeConesExplained: Article = {
  slug: 'orange-cones-explained',
  title: 'Why Orange Cones Are Orange — and What Each Spec Actually Means',
  excerpt:
    'Orange cones look the same to most people. Up close they vary on six specs: color shade, sheeting, height, cone weight, body construction, and spacing. Here is what each one means.',
  metaDescription:
    'Orange cones explained: why cones are orange, what the MUTCD says about height and bands, what 28 in vs 36 in means, and how sheeting and cone weight differ.',
  primaryKeyword: 'orange cones',
  secondaryKeywords: [
    'orange traffic cones',
    'orange safety cones',
    'orange construction cones',
    'orange road cones',
    'orange street cones',
    'large orange cones',
    'small orange cones',
    'orange cones for sale',
  ],
  targetVolume: 50000,
  datePublished: '2026-04-29',
  dateModified: '2026-12-27',
  readMinutes: 9,
  heroImage: '/photos/blog/orange-cones-explained.webp',
  heroAlt: 'Plain orange cone on a concrete walkway',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Orange cones are orange because ',
      h(
        'strong',
        null,
        'MUTCD Section 6K.03 calls for cones in work zones to be predominantly orange',
      ),
      '. Drivers see orange and read "temporary, slow down, follow the line." A road-ready orange cone is at least 18 inches tall for daytime work on low-speed roads, at least 28 inches tall for high-speed roads and all night work, and retroreflective or lighted at night. Most sit on a rubber base (about 4–10 lb in total). Below is what each of those specs means and why an "orange cone" is not just an orange cone.',
    ),

    h('h2', null, 'Why orange? The science of conspicuity'),
    h(
      'p',
      null,
      'The MUTCD picks colors for traffic-control devices on the principle that a driver should be able to identify a device’s function from its color alone before they have time to read it. Red means stop or prohibit, yellow means caution-permanent, white means regulatory, green means right-of-way, blue means motorist services, brown means recreational, and ',
      h('strong', null, 'orange means temporary traffic control'),
      '. The fluorescent variant pushes the orange into the green-blocking pigment range that flags as "this is happening right now, and it was not here yesterday."',
    ),
    h(
      'p',
      null,
      'Drivers learn this color encoding without being taught. By the time someone has held a license for a year, "orange cone" lights up the same neural pattern as "construction zone, narrow your lane, slow your speed." That is also why mixing colors on a single zone is a mistake — a red cone among orange cones reads as "stop here," and you suddenly have a queue where you wanted a merge.',
    ),

    h('h2', null, 'The six specs that separate one orange cone from another'),
    h(
      'p',
      null,
      'Two cones can look identical on a store shelf and behave very differently in a work zone. The specs that matter are:',
    ),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'Color shade.'), ' Predominantly orange, usually a fluorescent shade molded into the plastic. Repainted cones fade faster.'),
      h('li', null, h('strong', null, 'Reflective sheeting.'), ' White bands for night use. The project spec names the ASTM type, if any.'),
      h('li', null, h('strong', null, 'Height.'), ' 18, 28, or 36 inches. Decides which roads and hours the cone can be used for.'),
      h('li', null, h('strong', null, 'Cone weight.'), ' 4, 7, or 10 lb. Decides whether the cone stays upright in slipstream.'),
      h('li', null, h('strong', null, 'Body construction.'), ' One-piece PVC vs. PVC body + rubber base. Decides cone life span.'),
      h('li', null, h('strong', null, 'Spacing.'), ' In a taper, no more feet between cones than the speed limit in mph. Along a tangent, no more than twice that.'),
    ),

    h('h2', null, 'Color shade: molded-in orange vs. paint-store orange'),
    h(
      'p',
      null,
      'Traffic cones are pigmented in the resin during molding. The fluorescent dye is integral, not painted on, which is why a cone fades in sunlight rather than chipping. A repainted "orange cone" from a hardware store often uses a non-fluorescent acrylic top-coat that chalks.',
    ),
    h(
      'p',
      null,
      'In practice: before you order, ask whether the cone is molded in fluorescent orange resin or painted. Only the molded version holds its color.',
    ),

    h('h2', null, 'Reflective sheeting — what the collars actually do'),
    h(
      'p',
      null,
      'A bare PVC cone is hard to see past dusk. The reflective bands wrapped around the cone body are what make it a nighttime channelizer. The sheeting comes in several grades:',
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
            h('th', { className: 'text-left p-2 border-b' }, 'Sheeting grade'),
            h('th', { className: 'text-left p-2 border-b' }, 'Relative brightness'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best for'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'ASTM Type III (high intensity)'),
            h('td', { className: 'p-2' }, 'Good'),
            h('td', { className: 'p-2' }, 'Daytime + occasional dusk'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'ASTM Type IV (high-intensity prismatic)'),
            h('td', { className: 'p-2' }, 'Brighter'),
            h('td', { className: 'p-2' }, 'Common contractor choice for night work'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Diamond-grade prismatic (such as Type IX)'),
            h('td', { className: 'p-2' }, 'Brightest'),
            h('td', { className: 'p-2' }, 'Jobs where the spec asks for it'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'A 28- to 36-inch cone working past dusk needs two white bands: 6 inches wide, 3 to 4 inches from the top, and 4 inches wide, about 2 inches below the first. The MUTCD does not name an ASTM sheeting type for cones, so check the project spec.',
    ),

    h('h2', null, 'Heights, and why 18-inch orange cones are rarely the only size you need'),
    h(
      'p',
      null,
      'The MUTCD minimum for daytime work on low-speed roads (40 mph and below) is 18 inches. For high-speed roads (45 mph and above) and all night work it is 28 inches. ',
      h('strong', null, 'An 18-inch cone cannot go to a night job or a faster road.'),
      ' For most contractor work (county roads, paving, utility), 28 inches is the practical choice. The MUTCD does not require 36-inch cones at any speed, but many crews choose them on freeways and some project specs ask for them. The size logic is covered in the ',
      h('a', { href: '/blog/traffic-cones-buying-guide' }, 'traffic cones buying guide'),
      '.',
    ),

    h('h2', null, 'Cone weight — the spec everyone underbuys'),
    h(
      'p',
      null,
      'Cone weight is what keeps a cone upright. Wind and slipstream are the enemies, and a tipped cone no longer marks the line. The MUTCD sets no weight for cones, so treat these as practical advice: 7 lb is a common choice for road jobs, 10 lb helps on freeways and exposed sites, and 4 lb suits indoor and parking-lot use.',
    ),

    h('h2', null, 'One-piece PVC vs. rubber base — buy rubber'),
    h(
      'p',
      null,
      'A "rubber-base orange cone" is two pieces — fluorescent PVC body, recycled-rubber base — friction-fit or molded together. A "one-piece" or "all-PVC" cone stress-fractures at the base seam after one impact, so you end up replacing it more often. Buy rubber-base.',
    ),

    h('h2', null, 'Spacing: how far apart orange cones go'),
    h(
      'p',
      null,
      'MUTCD Section 6K.01 gives the spacing guidance for tapers: in feet, no more than the posted speed limit in mph. So a 35-mph taper has cones no more than 35 ft apart. Along a straight tangent the maximum is twice the speed limit, or 70 ft at 35 mph. Tighten the spacing if pedestrians are being routed along the same path. For lane-closure cone math by speed, see the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'cone-count guide'),
      ', or run the closure through the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'cone taper calculator'),
      ' for an automatic cone count.',
    ),

    h('h2', null, 'Other-color cones — when "orange cone" actually should not be orange'),
    h(
      'p',
      null,
      'Most cones are orange because most cones are channelizing roadway traffic. There are a few legitimate cases for other colors:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Lime / fluorescent yellow.'), ' Pedestrian-only hazard marking (wet floors, slip zones).'),
      h('li', null, h('strong', null, 'Red.'), ' Stop / no-entry zones, fire-lane reservation. Drivers misread red on a road as queue-and-wait.'),
      h('li', null, h('strong', null, 'Blue.'), ' ADA / accessible-stall marking and water-utility crews.'),
      h('li', null, h('strong', null, 'Pink-orange.'), ' A fluorescent shade sold for incident scenes. Check the agency spec before you use it on a public road.'),
    ),

  ),
  faqs: [
    {
      q: 'Why are traffic cones orange?',
      a: 'Orange is the MUTCD color for temporary traffic control, and cones used in work zones must be predominantly orange. Drivers see orange and read "temporary work zone."',
    },
    {
      q: 'Are all orange cones the same?',
      a: 'No. Orange cones vary on six specs: color shade (molded-in fluorescent vs. painted), reflective sheeting grade, height (18, 28, or 36 in), cone weight (4, 7, or 10 lb), body construction (one-piece PVC vs. PVC + rubber base), and spacing in deployment.',
    },
    {
      q: 'What does it mean when there are orange cones?',
      a: 'Orange cones signal temporary traffic control — a work zone, lane closure, or other short-duration change in the normal road geometry. They are not permanent road furniture; they channelize drivers around or away from a hazard or work area.',
    },
    {
      q: 'Are 18-inch orange cones MUTCD compliant?',
      a: 'Yes, for daytime work on low-speed roads (40 mph and below). High-speed roads (45 mph and above) and all night work need cones at least 28 inches tall. No speed requires 36-inch cones under the MUTCD, though a project spec may ask for them.',
    },
    {
      q: 'How long does the orange on a traffic cone last?',
      a: 'Fluorescent orange fades with sun exposure, and cones left outside full time fade faster than stored ones. A faded cone reads pink or pale instead of orange and should be replaced.',
    },
    {
      q: 'Can I paint an orange cone?',
      a: 'You can, but it will not last. Fluorescent-orange cones have the dye molded into the PVC resin during manufacture. Acrylic top-coat paint chalks and changes shade, so the cone may no longer read as orange.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Flares, Markers, Wands & Flags', path: '/work-zone-signs' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Safety Vests & Hi-Vis', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'traffic-cones-buying-guide',
    'parking-cones-buying-guide',
    'hazard-cones-vs-traffic-cones',
  ],
}
