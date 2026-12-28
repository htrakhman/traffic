import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "traffic safety cones" (50K/mo, High comp).
 * Pillar guide — broad coverage of the category, links out to the cluster
 * (sizes, colors, MUTCD, lane-closure math, parking, etc.). Topical-authority
 * play per Harold's 2026-04-27 directive.
 */
export const articleTrafficSafetyConesPillarGuide: Article = {
  slug: 'traffic-safety-cones-pillar-guide',
  title: 'Traffic Safety Cones: The Complete Guide (Sizes, Standards, and Use Cases)',
  excerpt:
    'Traffic safety cones are the most-used channelizing device on US roads — but most people buy the wrong size. This is the pillar guide: every size, color, weight, MUTCD spec, and use-case in one place.',
  metaDescription:
    'Complete guide to traffic safety cones: sizes (18/28/36 in), colors, cone weights, MUTCD specs, use cases, and common buying mistakes.',
  primaryKeyword: 'traffic safety cones',
  secondaryKeywords: [
    'safety cones',
    'traffic cones',
    'orange cones',
    'road cones',
    'cone for traffic',
    'cones safety',
    'traffic safety supply',
  ],
  targetVolume: 50000,
  datePublished: '2026-04-28',
  dateModified: '2026-12-27',
  readMinutes: 11,
  heroImage: '/photos/blog/traffic-safety-cones-pillar-guide.webp',
  heroAlt: 'Orange cones with bright bands marking a lane at an outdoor event',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A traffic safety cone is a hollow plastic channelizing device with a weighted base, used to route vehicles or pedestrians around a hazard. The federal ',
      h('strong', null, 'Manual on Uniform Traffic Control Devices (MUTCD)'),
      ' sets the rules for size, color, and reflectivity in any work zone on a public road. The short version: 18 inches is the minimum by day on low-speed roads, 28 inches is the minimum on high-speed roads (45 mph and up) and at night, and work-zone cones must be predominantly orange. The MUTCD does not require 36 inches at any speed. This guide covers every size, the details to check, and common mistakes.',
    ),

    h('h2', null, 'What "traffic safety cone" actually means'),
    h(
      'p',
      null,
      'The terminology is loose. "Traffic cone," "safety cone," "road cone," "street cone," "orange cone," "parking cone," and "construction cone" all describe the same product. The MUTCD uses the term "traffic cone" and treats them as channelizing devices (alongside drums, tubular markers, and vertical panels). The marketing term "traffic safety cone" emphasizes the safety-equipment use case. Functionally, they are all the same orange PVC body on a rubber-weighted base.',
    ),

    h('h2', null, 'A short history'),
    h(
      'p',
      null,
      'Traffic cones were invented by Charles D. Scanlon in 1940 — he patented a hollow rubber cone designed to mark fresh road paint without damaging vehicles. The design held up for 80+ years; modern cones use injection-molded PVC instead of rubber for the body, but the silhouette is unchanged. Orange is now the work-zone color under the MUTCD. Most innovation since 1980 has happened in the reflective sheeting (going from glass-bead to high-intensity prismatic) and in cone weight engineering — the recessed-cavity "sandbag-ready" base is a 2010s addition.',
    ),

    h('h2', null, 'The four sizes — and where each one belongs'),
    h('h3', null, '12-inch cones'),
    h(
      'p',
      null,
      '12-inch cones are not approved for vehicle traffic on any public road. Their entire use case is indoor: warehouse routing, training drills, sports / agility, retail merchandising, indoor showroom layout. They typically weigh about 1.5 to 2.5 lb and stack easily. Buy them only if your need is genuinely indoor.',
    ),

    h('h3', null, '18-inch cones (parking, low-speed, daytime)'),
    h(
      'p',
      null,
      '18-inch cones are the parking-lot and low-speed standard. The MUTCD allows them on low-speed roads (40 mph and below) by day only. High-speed roads and all night work need at least 28 inches. For a deeper buyer\'s guide on the parking-lot use case, see the ',
      h('a', { href: '/blog/parking-cones-buying-guide' }, 'parking cones buying guide'),
      '.',
    ),

    h('h3', null, '28-inch cones (the contractor default)'),
    h(
      'p',
      null,
      '28-inch cones with a rubber base (about 7 lb in total) are the most-used size on US road construction. They meet the MUTCD minimum height at any speed, stack reasonably for a pickup-bed or trailer rack, and meet the night rules when fitted with a 6-in and a 4-in white band. Most contractor "starter sets" are 20–30 cones in this size.',
    ),

    h('h3', null, '36-inch cones (nighttime, highway, freeway-speed)'),
    h(
      'p',
      null,
      '36-inch cones weighing about 10–12 lb are not required by the MUTCD at any speed, but many crews choose them for highway and night work, and some project specs ask for them. They are heavier (harder to stack and load) and take more truck space. Some agencies prefer drums for freeway tapers, with cones along the buffer and activity area.',
    ),

    h('h2', null, 'MUTCD specifications — what to check before you order'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Requirement'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Color'),
            h('td', { className: 'p-2' }, 'Predominantly orange in work zones.'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Minimum height (vehicle traffic)'),
            h('td', { className: 'p-2' }, '18 in by day at 40 mph and below; 28 in at 45 mph and up and for all night use.'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Reflective sheeting'),
            h('td', { className: 'p-2' }, 'At night, retroreflective or lighted. On 28 to 36 in cones: a 6 in white band 3 to 4 in from the top and a 4 in white band about 2 in below it. No ASTM type is named; check the project spec.'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Cone weight'),
            h('td', { className: 'p-2' }, 'None set by the MUTCD. In practice, many crews use 7 lb or more for road work.'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, 'Crashworthiness'),
            h('td', { className: 'p-2' }, 'If the project asks for crash-test documents, get them from the supplier.'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      h('em', null, 'Verify all MUTCD specs against the current published edition for your state — federal MUTCD is the floor, but your state DOT may have stricter requirements.'),
    ),

    h('h2', null, 'Use cases — by job type'),

    h('h3', null, 'Road construction lane closure'),
    h(
      'p',
      null,
      'A typical single-lane closure on a 40 mph county road needs 20–30 cones (28 in) for the taper, buffer, and activity area, plus a 25% spare buffer for losses. The exact count comes out of the MUTCD taper formula. The math is worked in detail in the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'cone count for a lane closure guide'),
      ' and the ',
      h('a', { href: '/blog/mutcd-taper-length-formula' }, 'taper length formula breakdown'),
      '.',
    ),

    h('h3', null, 'Utility / sewer / excavation'),
    h(
      'p',
      null,
      'Short-duration utility work uses smaller cone sets — typically 12–18 cones plus advance warning signs. Cones channelize traffic around a single dig, with the 28-inch size covering day and night work when it has reflective bands. The full small-job recipe is in the ',
      h('a', { href: '/blog/temporary-traffic-control-plan-utility-job' }, 'TTC plan for a utility job guide'),
      '.',
    ),

    h('h3', null, 'Parking and event'),
    h(
      'p',
      null,
      '18-inch cones weighing about 3–4 lb, spaced 8–10 ft apart, work for any parking-lot or event ingress job. A typical festival ingress is 50–150 cones; a sealcoat closure is 40–60.',
    ),

    h('h3', null, 'Emergency / incident response'),
    h(
      'p',
      null,
      'Fire / EMS / police in some areas use 28-inch fluorescent pink cones to mark incident scenes. The pink color distinguishes unplanned events from planned construction. Planned construction still uses orange.',
    ),

    h('h3', null, 'Pedestrian routing'),
    h(
      'p',
      null,
      'For pedestrian-only routing (sidewalk closure, mall, indoor event), 18-inch cones plus rope or retractable belt stanchions work better than 28-inch cones. Heavier cones look industrial and intimidate foot traffic. For sidewalk closures that touch vehicle traffic, see the ',
      h('a', { href: '/blog/pedestrian-crosswalk-signs-mutcd' }, 'pedestrian crosswalk signs guide'),
      '.',
    ),

    h('h2', null, 'Cone weight — the spec people overlook'),
    h(
      'p',
      null,
      'Cone weight matters as much as cone height. The base resists wind and the slipstream from a passing vehicle:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '2–4 lb:'), ' indoor and parking-lot only.'),
      h('li', null, h('strong', null, '7 lb:'), ' the common road-work choice.'),
      h('li', null, h('strong', null, '10 lb:'), ' faster roads and night work.'),
      h('li', null, h('strong', null, '12 lb (or recessed-cavity for sandbag):'), ' freeway and high-wind work. Many crews add a sandbag.'),
    ),

    h('h2', null, 'Reflective collars and sheeting grades'),
    h(
      'p',
      null,
      'The reflective collar is what makes a cone visible at night. The MUTCD cone section sets the band sizes but names no sheeting grade. There are three you will see:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Engineer Grade (Type I/II):'), ' the lowest reflectivity of the three. Many project specs ask for a brighter type.'),
      h('li', null, h('strong', null, 'High-Intensity Prismatic (Type IV):'), ' a common choice for road cones.'),
      h('li', null, h('strong', null, 'Diamond Grade (Type IX/XI):'), ' premium. Used mostly on signs.'),
    ),
    h(
      'p',
      null,
      'For most contractor cone sets, ASTM Type IV is a sound choice. Check the project spec, and specify it on the order; do not assume it is included in the cheap-imports SKUs.',
    ),

    h('h2', null, 'Common buying mistakes'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Buying 18-inch for a road job.'), ' 18-inch cones are only for daytime work on low-speed roads. High-speed roads and night work need at least 28 inches.'),
      h('li', null, h('strong', null, 'Skipping the reflective collar.'), ' "Daytime job, do not need it" — until you run past dusk.'),
      h('li', null, h('strong', null, 'Solid PVC base.'), ' Cracks on the first vehicle hit. Always buy rubber base.'),
      h('li', null, h('strong', null, 'No spec sheet.'), ' Ask for the height, cone weight, band widths, and sheeting type in writing before you order.'),
      h('li', null, h('strong', null, 'Under-counting.'), ' Buy 25% more than the calculated minimum. Cones get stolen, run over, and lost in the lot.'),
    ),

    h('h2', null, 'How long do safety cones last?'),
    h(
      'p',
      null,
      'There is no fixed life. The first thing to go is usually the fluorescent-orange color, which sunlight bleaches toward pale pink. Replacement triggers:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Color faded past pink — "pumpkin" rather than "fluorescent" — replace.'),
      h('li', null, 'Reflective collar peeling at the edges — replace, or recollar if cone body is still good.'),
      h('li', null, 'Cracked PVC at the cone-to-base seam — retire, the cone is now unstable.'),
      h('li', null, 'Base damage from repeated vehicle hits — base alone can be replaced on most premium models; cheap imports are throw-away.'),
    ),

    h('h2', null, 'Common cone configurations'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Size'),
            h('th', { className: 'text-left p-2 border-b' }, 'Base'),
            h('th', { className: 'text-left p-2 border-b' }, 'Reflective'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '18 in'),
            h('td', { className: 'p-2' }, '3 lb'),
            h('td', { className: 'p-2' }, 'None'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '28 in'),
            h('td', { className: 'p-2' }, '7 lb'),
            h('td', { className: 'p-2' }, 'None (daytime only)'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '28 in'),
            h('td', { className: 'p-2' }, '10 lb'),
            h('td', { className: 'p-2' }, 'Double collar'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '36 in'),
            h('td', { className: 'p-2' }, '10 lb'),
            h('td', { className: 'p-2' }, 'Double collar'),
          ),
          h(
            'tr',
            null,
            h('td', { className: 'p-2' }, '36 in'),
            h('td', { className: 'p-2' }, '12 lb / sandbag-ready'),
            h('td', { className: 'p-2' }, 'Double collar'),
          ),
        ),
      ),
    ),
    h('p', null, 'When you ask for a quote, name the size, cone weight, and collar from this table along with your quantity.'),
  ),
  faqs: [
    {
      q: 'What is a traffic safety cone?',
      a: 'A traffic safety cone is a hollow PVC channelizing device — typically fluorescent orange with a weighted rubber base — used to route vehicles or pedestrians around a hazard. The MUTCD treats them as channelizing devices alongside drums and tubular markers.',
    },
    {
      q: 'What sizes do traffic safety cones come in?',
      a: '12 in, 18 in, 28 in, and 36 in are the standard sizes. 12 in is indoor-only; 18 in is parking and low-speed daytime work; 28 in is the contractor default and the MUTCD minimum on high-speed roads and at night; 36 in is an option for more visibility and is not required by the MUTCD.',
    },
    {
      q: 'Are traffic safety cones reflective?',
      a: 'For night use on the road they must be retroreflective or lighted. On 28 to 36 in cones, the MUTCD calls for a 6 in white band near the top and a 4 in white band below it. Daytime-only parking-lot cones can skip the collar.',
    },
    {
      q: 'What does each cone color mean?',
      a: 'Orange is for work zones; the MUTCD requires cones there to be predominantly orange. Fluorescent pink is used by some agencies at incident scenes. Lime / yellow is pedestrian-hazard only. Red is stop or no-entry zones (do not use for routing). Blue is ADA / accessible-stall marking.',
    },
    {
      q: 'How heavy should the base be?',
      a: 'The MUTCD sets no cone weight. As a practical guide: 3 to 5 lb for indoor / parking-lot use, 7 lb for general road work, 10 lb for faster roads and night work, and 12 lb for freeways and high wind.',
    },
    {
      q: 'How long do safety cones last?',
      a: 'There is no fixed life. Sun, storage and vehicle hits decide it. Once the color looks pink rather than orange, or the collar is dull or peeling, retire the cone.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'road-cones-vs-traffic-cones',
    'parking-cones-buying-guide',
    'how-many-cones-for-lane-closure',
  ],
}
