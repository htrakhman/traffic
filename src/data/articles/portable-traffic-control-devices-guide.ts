import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Article 5 - Targets "portable traffic control devices" (500/mo, Low comp 9)
 * Secondary: "portable traffic signal system", "portable traffic control lights",
 *            "portable barricade", "portable barricade system", "portable arrow board",
 *            "portable traffic cones"
 */
export const articlePortableTrafficControlDevicesGuide: Article = {
  slug: 'portable-traffic-control-devices-guide',
  title: 'Portable Traffic Control Devices: Types, Uses, and Crash Ratings',
  excerpt:
    'Portable signals, cones, rumble strips, and barricades for short-term or mobile work zones. What crash testing means for each, and when to use each type.',
  metaDescription:
    'Portable traffic control devices guide: signals, cones, drums, rumble strips, crash testing, and when to deploy portable vs permanent.',
  primaryKeyword: 'portable traffic control devices',
  secondaryKeywords: [
    'portable traffic signal system',
    'portable traffic control lights',
    'portable barricade',
    'portable barricade system',
    'portable arrow board',
    'portable traffic cones',
  ],
  targetVolume: 500,
  datePublished: '2026-04-19',
  dateModified: '2026-12-28',
  readMinutes: 10,
  heroImage: '/photos/blog/portable-traffic-control-devices-guide.webp',
  heroAlt: 'Roadside message sign reading expect long delays',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Portable traffic control devices include everything from standard cones to solar-powered signals and portable barricades. They are built to move between sites and withstand repeated deployment. On public roads they also have to meet the MUTCD, and the project spec may ask for crash-test documentation. This guide covers the main types, when each is appropriate, and how to choose between portable and permanent solutions.',
    ),
    h('h2', null, 'What are portable traffic control devices?'),
    h(
      'p',
      null,
      'Portable traffic control devices are traffic management tools designed for repeated deployment, quick setup, and transport between job sites. They include cones, drums, barricades, portable signals, rumble strips, and portable arrow boards. Unlike permanent infrastructure (fixed signals, painted lines), portable devices can be deployed in hours and removed without leaving a trace.',
    ),
    h('h2', null, 'What is the difference between portable cones and channelizing drums?'),
    h(
      'p',
      null,
      'Cones are light and stack easily. The MUTCD minimum height is 18 inches for daytime work on low-speed roads and 28 inches for high-speed roads and all night use, so a 28-inch cone (7-12 pounds) can be used at any speed. Drums are at least 36 inches tall and 18 inches wide, heavier (20-40 pounds), and more stable in wind, but they take more storage space. For mobile utility work, cones are common. For highway multi-day work, many agencies and crews prefer drums.',
    ),
    h('h2', null, 'What is a portable traffic signal system and when is one used?'),
    h(
      'p',
      null,
      'A portable traffic signal system is a solar-powered or battery-powered signal head (red, yellow, green) mounted on a portable mast or trailer. They control traffic at intersections or work zones where a permanent signal is not installed. They are used for: (1) short-term lane closures at intersections, (2) multi-way stop replacements, (3) event traffic control. Signals on public roads need the road agency\'s approval, so check the project spec before you plan on one.',
    ),
    h(
      'p',
      null,
      'See the ',
      h(
        'a',
        { href: 'https://www.atssa.com/', target: '_blank', rel: 'noopener noreferrer' },
        'ATSSA website',
      ),
      ' for training and industry resources.',
    ),
    h('h2', null, 'What are rumble strips and portable rumble strips?'),
    h(
      'p',
      null,
      'Rumble strips are ridged or toothed devices placed in the roadway that vibrate and produce noise when driven over, alerting drivers to hazards or transitions. Permanent rumble strips are milled into pavement; portable rumble strips are self-contained rubber or plastic units that can be placed and removed. Portable rumble strips are used at work zone tapers, merge points, and lane transition areas. They enhance awareness of lane changes without blocking traffic.',
    ),
    h(
      'div',
      { className: 'overflow-x-auto' },
      h(
        'table',
        null,
        h(
          'thead',
          null,
          h(
            'tr',
            null,
            h('th', null, 'Device Type'),
            h('th', null, 'Setup Time'),
            h('th', null, 'Speed Range'),
            h('th', null, 'Durability'),
            h('th', null, 'Best Use Case'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', null, 'Cones (28")'), h('td', null, '5-10 min'), h('td', null, 'Any (28 in or taller)'), h('td', null, 'Medium'), h('td', null, 'Short-term and mobile work')),
          h('tr', null, h('td', null, 'Drums (36")'), h('td', null, '10-15 min'), h('td', null, 'Any'), h('td', null, 'High'), h('td', null, 'Multi-day work, highway tapers')),
          h('tr', null, h('td', null, 'Portable barricades (Type I/II/III)'), h('td', null, '10-20 min'), h('td', null, 'Type II or III for high-speed roads'), h('td', null, 'Very high'), h('td', null, 'Closures (Type III to close a road)')),
          h('tr', null, h('td', null, 'Portable signal'), h('td', null, '30-60 min'), h('td', null, 'All'), h('td', null, 'High'), h('td', null, 'Intersection control, multi-way stops')),
          h('tr', null, h('td', null, 'Portable rumble strip'), h('td', null, '5-10 min'), h('td', null, 'All'), h('td', null, 'Medium'), h('td', null, 'Transition warning, merge awareness')),
        ),
      ),
    ),
    h('h2', null, 'What does NCHRP 350 / MASH certification mean for portable devices?'),
    h(
      'p',
      null,
      'NCHRP 350 (now superseded by AASHTO MASH) is a crash testing standard that evaluates how roadside and work-zone hardware behaves when struck by a vehicle. For cones, drums, and barricades, the point is that the device should not injure occupants when hit. It does not mean the device stops a vehicle. Ask the supplier for the crash-test documentation and check it against the project spec.',
    ),
    h(
      'p',
      null,
      'The crash-test criteria every manufacturer is measured against are published by AASHTO in MASH and by the ',
      h(
        'a',
        { href: 'https://safety.fhwa.dot.gov/roadway_dept/countermeasures/reduce_crash_severity/', target: '_blank', rel: 'noopener noreferrer' },
        'FHWA Office of Safety roadside hardware program',
      ),
      ', which is the reference state DOTs and federal-aid inspectors check before approving a device.',
    ),
    h('h2', null, 'When should I use portable devices instead of permanent solutions?'),
    h(
      'p',
      null,
      'Use portable devices when: (1) The work is temporary (days or weeks, not months). (2) You move between multiple sites (a utility crew covering a service area). (3) The site is not your property (you cannot install permanent infrastructure). (4) The job scope is uncertain and may change. Use permanent devices (fixed signals, painted lines, installed bollards) when: (1) The closure is permanent or semi-permanent (6+ months). (2) The location is stable and public-facing. (3) You want to eliminate ongoing setup labor. (4) The site is owned or operated by a public agency with long-term responsibility.',
    ),
    h('h2', null, 'What is ATSSA certification and why does it matter?'),
    h(
      'p',
      null,
      'ATSSA (American Traffic Safety Services Association) is a trade association for the roadway safety industry, known for its worker training and certification. If a product listing mentions ATSSA, ask what the claim covers, and check the device itself against the MUTCD and the project spec.',
    ),
    h('h2', null, 'How do I transport portable traffic control devices?'),
    h(
      'p',
      null,
      'Cones stack in crates or bins (50-100 per crate). Drums require individual storage or rack systems. Portable barricades should be stored flat or upright in a secure rack. Portable signal heads are mounted on trailers or in protective cases. Budget space for secure, weather-protected storage (a storage unit or covered yard area).',
    ),
  ),
  faqs: [
    {
      q: 'Can I use homemade or non-standard portable devices on a public road?',
      a: 'Not in a public-road work zone. Devices there have to meet the MUTCD and the project spec, and homemade ones usually do not.',
    },
    {
      q: 'Are portable traffic signals (temporary signals) the same as permanent signals?',
      a: 'No. Portable signals are smaller, solar-powered or battery-powered, and designed for temporary deployment. Permanent signals are larger, AC-powered, and wired into traffic management systems. They serve the same function but are designed for different deployment timelines.',
    },
    {
      q: 'Do portable cones and drums expire or have a shelf life?',
      a: 'There is no reliable figure in years. Sun and handling wear plastic over time. Replace a cone or drum when it is cracked, faded pale, or its reflective bands look dull at night.',
    },
    {
      q: 'What happens if wind blows over a portable cone or drum?',
      a: 'Cones are light and can blow over in high wind (30+ mph). Drums are heavier and more stable. If wind is forecast, use heavier devices or weight them down with sandbags or water weights. Never rely on cones alone in windy conditions.',
    },
    {
      q: 'Can I use a portable barricade as a permanent one if I leave it in place?',
      a: 'Technically, yes, but it\'s not ideal. Portable barricades are designed for repeated setup/removal and may degrade faster with permanent exposure. If you need a permanent barrier, install one. Portable devices are meant to be portable.',
    },
    {
      q: 'Do portable signals require a traffic engineer to install?',
      a: 'It depends on the jurisdiction. Some areas require a licensed engineer or Traffic Control Supervisor to oversee setup and programming. Check with your local DOT, and ask what training it expects from operators.',
    },
    {
      q: 'What maintenance do portable cones and drums need?',
      a: 'Clean them regularly to maintain retroreflectivity (reflectivity decreases with dirt accumulation). Inspect for cracks, missing reflectors, or fading. Replace any damaged devices. Budget 10-15% of fleet annually for replacement.',
    },
    {
      q: 'Can portable rumble strips be used on any road surface?',
      a: 'Rumble strips work best on paved surfaces. On gravel, dirt, or poor pavement, they may not seat properly or may shift. Always verify compatibility with your road surface before deployment.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
    { label: 'Message Boards', path: '/work-zone-signs' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: ['uniform-traffic-control-devices-mutcd-guide', 'automated-flagger-assistance-device-afad-guide'],
}
