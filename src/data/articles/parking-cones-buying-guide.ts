import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "parking cones" (50K/mo, High comp).
 * Commercial-intent buyer's guide — parking-lot operators / property managers
 * Googling for what to actually order. Pivots toward TrafficKit's purchase +
 * same-day-delivery offering.
 */
export const articleParkingConesBuyingGuide: Article = {
  slug: 'parking-cones-buying-guide',
  title: 'Parking Cones: What to Buy for Lots, Garages, and Private Property (2026 Guide)',
  excerpt:
    'Most "parking cones" people buy are too short, too light, and quick to fade. Here is the size, weight, color, and quantity to actually order for a lot, garage, or event — plus what to skip.',
  metaDescription:
    'Parking cones buying guide: 18 in vs 28 in, cone weights, colors, and how many to order for lots, garages, valet, and events.',
  primaryKeyword: 'parking cones',
  secondaryKeywords: [
    'orange cones',
    'safety cones',
    'parking lot cones',
    'cone for traffic',
    'small traffic cones',
    'cones for parking',
    'parking cones for sale',
  ],
  targetVolume: 50000,
  datePublished: '2026-04-28',
  dateModified: '2026-12-27',
  readMinutes: 9,
  heroImage: '/photos/blog/parking-cones-buying-guide.webp',
  heroAlt: 'Orange cones holding a parking space between parked cars',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'For a parking lot, garage, or private-property job, ',
      h('strong', null, '18-inch fluorescent-orange cones with a rubber base (about 3–4 lb in total) are the right buy for most lots.'),
      ' Skip the 6-inch and 12-inch novelty cones — they are light, tip easily, and are hard for drivers to see. For a typical surface lot you want 12–24 cones; a parking garage with two-way ramp control needs 20–40; a valet line wants 8–12 plus a couple of "VALET" sign stands. Below is the full size-by-application guide, plus the colors that mean different things.',
    ),

    h('h2', null, 'Are parking cones the same as traffic cones?'),
    h(
      'p',
      null,
      '"Parking cones," "safety cones," "orange cones," and "traffic cones" all describe the same product family — a hollow PVC body in fluorescent orange with a weighted rubber base. The terms are interchangeable in casual use. The MUTCD (Manual on Uniform Traffic Control Devices) calls them "traffic cones" and sets 18 inches as the minimum height on low-speed roads by day. Shorter cones, such as 6-inch agility cones or 12-inch sport cones, fall below that. If you are routing cars, do not buy below 18 inches.',
    ),
    h(
      'p',
      null,
      'For a side-by-side on the terminology overlap, see the ',
      h('a', { href: '/blog/road-cones-vs-traffic-cones' }, 'road cones vs. traffic cones guide'),
      '.',
    ),

    h('h2', null, 'Size by application'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Use'),
            h('th', { className: 'text-left p-2 border-b' }, 'Cone size'),
            h('th', { className: 'text-left p-2 border-b' }, 'Cone weight'),
            h('th', { className: 'text-left p-2 border-b' }, 'Why'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Indoor warehouse / showroom'),
            h('td', { className: 'p-2' }, '12 in or 18 in'),
            h('td', { className: 'p-2' }, '1.5–4 lb'),
            h('td', { className: 'p-2' }, 'No wind, low speed. Easy to stack.'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Surface parking lot'),
            h('td', { className: 'p-2' }, '18 in'),
            h('td', { className: 'p-2' }, '3–4 lb'),
            h('td', { className: 'p-2' }, 'Visible to drivers, stays put in light wind.'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Parking garage / structured lot'),
            h('td', { className: 'p-2' }, '28 in'),
            h('td', { className: 'p-2' }, '7 lb'),
            h('td', { className: 'p-2' }, 'Ramp slipstream tips lighter cones.'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Valet / hotel drop-off'),
            h('td', { className: 'p-2' }, '18 in or 28 in'),
            h('td', { className: 'p-2' }, '3–7 lb'),
            h('td', { className: 'p-2' }, '28 in is easier to see where cars exit faster; otherwise 18 in.'),
          ),
          h(
            'tr',
            null,
            h(
              'td',
              { className: 'p-2' },
              'Event ingress / festival',
            ),
            h('td', { className: 'p-2' }, '18 in'),
            h('td', { className: 'p-2' }, '3–4 lb'),
            h('td', { className: 'p-2' }, 'Channelize foot + slow vehicle traffic.'),
          ),
          h(
            'tr',
            null,
            h(
              'td',
              { className: 'p-2' },
              'Driveway / residential',
            ),
            h('td', { className: 'p-2' }, '12 in or 18 in'),
            h('td', { className: 'p-2' }, '1.5–4 lb'),
            h('td', { className: 'p-2' }, 'Reserve-this-spot duty, low speed.'),
          ),
          h(
            'tr',
            null,
            h(
              'td',
              { className: 'p-2' },
              'Cones placed on the road next to a lot',
            ),
            h('td', { className: 'p-2' }, '28 in'),
            h('td', { className: 'p-2' }, '7 lb'),
            h('td', { className: 'p-2' }, 'Meets the MUTCD height on any road, day or night (with reflective bands). 18 in is the daytime minimum at low speed.'),
          ),
        ),
      ),
    ),

    h('h2', null, 'Colors — what each one means'),
    h(
      'p',
      null,
      'Almost every parking cone you will ever buy is fluorescent orange because the MUTCD requires work-zone cones to be predominantly orange. But there are real cases for other colors:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Orange (default).'), ' Construction, parking, lane-routing, anywhere a driver needs to be steered.'),
      h('li', null, h('strong', null, 'Lime / yellow.'), ' Pedestrian safety only — wet floor, broken tile, slip hazards. Not for car routing.'),
      h('li', null, h('strong', null, 'Red.'), ' "Stop / no entry" zones, fire-lane reservation, security blockades. Do not use for actual road work — drivers misread red as stop-and-wait, then you have a queue problem.'),
      h('li', null, h('strong', null, 'Blue.'), ' Reserved for ADA / accessible parking marking and water-utility crews. Property managers occasionally buy a couple to mark accessible-only stalls during repaves.'),
      h('li', null, h('strong', null, 'White.'), ' Indoor showroom / trade-show only. Useless outside.'),
      h('li', null, h('strong', null, 'Fluorescent pink.'), ' Used by some fire, police, and EMS agencies at incident scenes. Not a usual parking-lot color.'),
    ),

    h('h2', null, 'How many parking cones do you actually need?'),
    h(
      'p',
      null,
      'Quantity comes down to the perimeter you are channelizing. The working rule for parking-lot work is ',
      h('strong', null, 'one cone every 8–10 feet'),
      ' along the routing path, plus a 25% spare buffer for losses (cones get stolen, run over, and forgotten in the lot at end of shift).',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Single closed parking row (10–12 stalls):'), ' 10–12 cones.'),
      h('li', null, h('strong', null, 'Double row + crossover lane:'), ' 20–25 cones.'),
      h('li', null, h('strong', null, 'Full half-lot closure for restripe / sealcoat:'), ' 40–60 cones.'),
      h('li', null, h('strong', null, 'Garage two-way ramp control:'), ' 20–30 cones plus 2–4 directional sign stands.'),
      h('li', null, h('strong', null, 'Valet ingress + queue:'), ' 8–12 cones plus a "VALET" stand.'),
      h('li', null, h('strong', null, 'Special-event ingress (church / school / wedding):'), ' 30–80 cones depending on driveway length.'),
    ),
    h(
      'p',
      null,
      'For closures that touch a public road — like a parking lot whose driveway dumps onto a 35 mph county road — the cone math changes. Use the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'cone-count guide for lane closures'),
      ' for the taper math. Or open the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'SiteMapPlanner'),
      ' and lay out the lot — it will spit back a cone count sized to the speed limit.',
    ),

    h('h2', null, 'PVC body vs. rubber-base — and why rubber wins for parking lots'),
    h(
      'p',
      null,
      'Cones come in two construction styles: solid one-piece PVC (light, brittle) and PVC body + recycled-rubber base (slightly heavier). For parking-lot duty, ',
      h('strong', null, 'always buy rubber-base.'),
      ' A driver will roll over your cone at some point. A rubber base survives and pops back up; a solid PVC base cracks at the seam, the cone lists, and the weight redistribution makes it tip in any wind. Buy rubber up front.',
    ),

    h('h2', null, 'Reflective collars — when do you need them?'),
    h(
      'p',
      null,
      'For daytime-only lot work (a typical sealcoat or restripe), no. For any cone that will sit out overnight or during dawn/dusk, yes, choose cones with reflective bands. ASTM Type IV high-intensity prismatic sheeting is a common choice. If the cones will sit on a public road at night, the MUTCD minimum is 28 inches, with a 6-inch and a 4-inch white band, or lighted.',
    ),
    h(
      'p',
      null,
      'For 24-hour event setups (festivals, race courses, multi-day site work), many buyers choose double collars (6 in + 4 in) so drivers see more reflective surface.',
    ),

    h('h2', null, 'Storage and care — the part nobody buys for'),
    h(
      'p',
      null,
      'Parking cones live or die by storage. Cones usually fail early because they were stacked in a hot truck bed for a summer and warped, or piled with the bases inside out and split. The two things that double cone life:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'A cone rack with a vertical post — cones drop on, base-down, no compression.'),
      h('li', null, 'A canvas cover or shaded shed for any cones in long-term storage. Sunlight bleaches fluorescent orange even when the cones are off-duty.'),
    ),

    h('h2', null, 'Typical order sizes by buyer'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Tier'),
            h('th', { className: 'text-left p-2 border-b' }, 'Typical buyer'),
            h('th', { className: 'text-left p-2 border-b' }, 'Order size'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Starter'),
            h('td', { className: 'p-2' }, 'Single-property mgr, valet, small church'),
            h('td', { className: 'p-2' }, '12× 18 in / 3 lb'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Lot operator'),
            h('td', { className: 'p-2' }, 'Multi-stall lot, garage'),
            h('td', { className: 'p-2' }, '24× 18 in / 7 lb'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Property co.'),
            h('td', { className: 'p-2' }, 'Sealcoat / paving sub'),
            h('td', { className: 'p-2' }, '50× 18 in + 12× 28 in'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Event ops'),
            h('td', { className: 'p-2' }, 'Festival, parking-lot ministry, school'),
            h('td', { className: 'p-2' }, '80× 18 in + 6× sign stands'),
          ),
        ),
      ),
    ),

    h('h2', null, 'Common parking-cone mistakes'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Faded orange.'), ' Cones that look pink instead of orange are harder to see and should be retired.'),
      h('li', null, h('strong', null, 'Tipped cones in wind.'), ' If a 4 lb cone keeps tipping, you bought too light for the lot — step up to a 28-inch, 7 lb cone. Adding a sandbag works in a pinch.'),
      h('li', null, h('strong', null, 'Wrong color for the use.'), ' Red cones on a sealcoat closure send the wrong signal — drivers stop, queue forms, and you have a complaint. Use orange for routing.'),
      h('li', null, h('strong', null, 'Insufficient count.'), ' One cone every 20 feet is not enough. Drivers cut between cones spaced wider than ~10 ft.'),
    ),
  ),
  faqs: [
    {
      q: 'What size are standard parking cones?',
      a: '18 inches with a rubber base (about 3 to 4 lb in total) is the parking-lot default. Smaller (12 in) is fine indoors; larger (28 in) is a better choice for busy entrances, and it is the MUTCD minimum for cones on a high-speed road or on any road at night.',
    },
    {
      q: 'Are 18-inch cones legal for parking lots?',
      a: 'Yes. The MUTCD does not regulate private parking lots the same way it regulates public roads. 18-inch cones are the standard size for surface lots, garages, and valet lines. On a public road, the MUTCD minimum is 18 inches by day at low speed and 28 inches on high-speed roads and at night.',
    },
    {
      q: 'How many parking cones do I need for a lot?',
      a: 'Plan one cone every 8–10 feet of routing path, plus a 25% spare buffer. A 12-stall row needs 10–12 cones; a half-lot closure for sealcoat needs 40–60; a parking-garage ramp-control setup needs 20–30. For closures that touch a public road, switch to the lane-closure cone math.',
    },
    {
      q: 'What color cone should I buy?',
      a: 'Fluorescent orange for almost every use case (the MUTCD work-zone color). Lime/yellow for pedestrian-only hazard marking. Red ONLY for stop or no-entry zones — never for routing, drivers misread it. Blue is reserved for ADA / accessible-stall marking.',
    },
    {
      q: 'Are parking cones reflective?',
      a: 'Daytime-only lots: not required. Anything that sits past dusk: choose cones with reflective bands. ASTM Type IV high-intensity prismatic is a common grade. On a public road at night, the MUTCD calls for at least 28-inch cones with a 6-inch and a 4-inch white band, or lighted cones.',
    },
    {
      q: 'How long do parking cones last?',
      a: 'There is no fixed life. Cones left in the sun around the clock usually fade before the body wears out. Shaded storage slows that. Replace a cone when it looks pink or pale, or when it is cracked.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Parking Blocks', path: '/traffic-safety-supplies' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Speed Bumps & Humps', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'road-cones-vs-traffic-cones',
    'how-many-cones-for-lane-closure',
  ],
}
