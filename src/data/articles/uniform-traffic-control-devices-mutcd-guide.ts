import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * PILLAR ARTICLE - Targets "uniform traffic control devices" (50,000/mo, Low comp)
 * Secondary: "traffic control devices", "temporary traffic control devices", "MUTCD",
 *            "channelizing devices", "pedestrian channelizing devices"
 */
export const articleUniformTrafficControlDevicesMutcdGuide: Article = {
  slug: 'uniform-traffic-control-devices-mutcd-guide',
  title: 'What Are Uniform Traffic Control Devices? An MUTCD Field Guide',
  excerpt:
    'A comprehensive breakdown of uniform traffic control devices, MUTCD standards, and how each device category keeps work zones and traffic safe. Written for contractors and DOT crews.',
  metaDescription:
    'Uniform traffic control devices explained: MUTCD standards, device categories, barricades, signs, signals, and markings. Complete field reference for road work.',
  primaryKeyword: 'uniform traffic control devices',
  secondaryKeywords: [
    'traffic control devices',
    'temporary traffic control devices',
    'MUTCD',
    'channelizing devices',
    'pedestrian channelizing devices',
  ],
  targetVolume: 50000,
  datePublished: '2026-04-19',
  dateModified: '2026-04-28',
  readMinutes: 13,
  heroImage: '/photos/blog/uniform-traffic-control-devices-mutcd-guide.webp',
  heroAlt: 'Four-way traffic signal showing red against a blue sky',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Uniform traffic control devices (UTCDs) are the signs, signals, markings, and physical barriers that keep drivers, pedestrians, and work crews safe in traffic. Every state and federal agency is required to use them. This guide explains what the MUTCD is, how device categories work, and when each type is required.',
    ),
    h('h2', null, 'What is the MUTCD?'),
    h(
      'p',
      null,
      'The Manual on Uniform Traffic Control Devices (MUTCD) is the national standard for all traffic control devices used on U.S. roads and highways. Published by the Federal Highway Administration (FHWA) and adopted by every state, the MUTCD sets minimum design, placement, and operational standards for signs, signals, markings, and temporary work zone devices. The 11th Edition became effective January 18, 2024, with an updated revision released in December 2025.',
    ),
    h(
      'p',
      null,
      'See the official ',
      h(
        'a',
        { href: 'https://mutcd.fhwa.dot.gov/', target: '_blank', rel: 'noopener noreferrer' },
        'FHWA MUTCD website',
      ),
      ' for the full text and technical provisions.',
    ),
    h('h2', null, 'What are the five categories of traffic control devices?'),
    h(
      'p',
      null,
      'The MUTCD organizes traffic control devices into five core categories: signs, signals, markings, channelizing devices, and temporary traffic control devices. Each category has its own chapters, specifications, and placement rules.',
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
          h('tr', null, h('th', null, 'Category'), h('th', null, 'Examples'), h('th', null, 'Purpose'), h('th', null, 'MUTCD Chapter')),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', null, 'Warning Signs'),
            h('td', null, 'Road Work Ahead, Lane Closed, Flagger Ahead'),
            h('td', null, 'Alert drivers to hazards and work zones'),
            h('td', null, '2C'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Regulatory Signs'),
            h('td', null, 'Stop, Yield, Speed limits'),
            h('td', null, 'Communicate legal requirements'),
            h('td', null, '2B'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Traffic Control Signals'),
            h('td', null, 'Red, yellow, green lights; arrow signals'),
            h('td', null, 'Control traffic flow at intersections'),
            h('td', null, '4D'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Pavement Markings'),
            h('td', null, 'Lane lines, edge lines, temporary tape'),
            h('td', null, 'Delineate lanes and work boundaries'),
            h('td', null, '3B'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Channelizing Devices'),
            h('td', null, 'Cones, drums, barricades, delineators'),
            h('td', null, 'Physically separate traffic and work areas'),
            h('td', null, '6K'),
          ),
        ),
      ),
    ),
    h('h2', null, 'What are channelizing devices and when are they required?'),
    h(
      'p',
      null,
      'Channelizing devices are placed in or beside the roadway to guide traffic. They include cones, drums, barricades, and tubular markers. Most work zone tapers, lane shifts, and temporary closures use them. MUTCD Chapter 6K in the 11th edition covers their height, color, markings, and spacing. They guide drivers. They do not stop vehicles.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Traffic cones'), ' - at least 18" for daytime work on low-speed roads, and at least 28" for high-speed roads and all night use. Spacing guidance, in feet, is no more than the speed limit in mph in a taper (25 ft at 25 mph, 45 ft at 45 mph) and twice that along the straight run.'),
      h('li', null, h('strong', null, 'Channelizing drums'), ' - larger, heavier devices, at least 36 inches high and 18 inches wide, often used for multi-day work zones on higher-speed roads.'),
      h('li', null, h('strong', null, 'Type I, II, III barricades'), ' - striped, reflective rails on a frame. Type II or III goes on high-speed roads, and Type III should be used to close a road.'),
      h('li', null, h('strong', null, 'Delineators and posts'), ' - edge markers for multi-lane closures and lane shifts.'),
    ),
    h('h2', null, 'What is the difference between temporary and permanent traffic control devices?'),
    h(
      'p',
      null,
      'Temporary traffic control (TTC) devices are deployed for work zones, events, and short-term traffic management, and are covered in MUTCD Part 6. They are built to be moved, and their placement follows the traffic control plan for the job, which changes with speed, road type, and duration.',
    ),
    h(
      'p',
      null,
      'Permanent devices (e.g., a speed limit sign on a town street) are typically in place year-round and can use different placement criteria.',
    ),
    h('h2', null, 'What are automated flagger assistance devices (AFADs)?'),
    h(
      'p',
      null,
      'An AFAD is a traffic control device that enables a flagger to stop and release traffic from a remote location without standing in the roadway. Under MUTCD Section 6E.04, AFADs come in two types: STOP/SLOW AFADs (with two sides, one showing STOP and one showing SLOW) and Red/Yellow Lens AFADs. AFADs are only allowed in single-lane traffic situations and must be operated by a trained flagger who never leaves the device unattended.',
    ),
    h(
      'p',
      null,
      'See the ',
      h(
        'a',
        { href: 'https://mutcd.fhwa.dot.gov/HTM/2003r1/afad/afad_tech012705.htm', target: '_blank', rel: 'noopener noreferrer' },
        'FHWA AFAD Technical Provisions',
      ),
      ' for crash testing and operational details.',
    ),
    h('h2', null, 'What are the retroreflectivity and visibility standards?'),
    h(
      'p',
      null,
      'Devices used at night have to be retroreflective (they reflect light back to the source) or lighted. For cones from 28 to 36 inches, that means a 6-inch white band 3 to 4 inches from the top and a 4-inch white band about 2 inches below it. The MUTCD does not name an ASTM sheeting type for cones, but many project specs do. Check the spec for the sheeting type on each device and for whether warning lights are called for.',
    ),
    h('h2', null, 'What does MUTCD-compliant mean for a work zone?'),
    h(
      'p',
      null,
      'A MUTCD-compliant work zone follows the standard four-zone layout: Advance Warning Zone (500-1000 feet upstream, depending on speed), Transition Zone (taper where lanes narrow), Activity Zone (where work happens), and Termination Zone (return to normal). Each zone must have advance warning signs, proper device spacing, and appropriate channelizing based on traffic speed, lane configuration, and work duration.',
    ),
    h('h2', null, 'What is crashworthiness and why does it matter?'),
    h(
      'p',
      null,
      'Crashworthiness describes how a device behaves when a vehicle hits it. For cones, drums, and barricades, the goal is that the device does not injure the people in the vehicle. For barriers, the goal is to redirect the vehicle. The older test standard is NCHRP Report 350 and the newer one is AASHTO MASH (Manual for Assessing Safety Hardware). Ask for the crash-test documentation for the exact model and check it against the project spec.',
    ),
    h(
      'p',
      null,
      'The federal handoff from NCHRP Report 350 to the newer AASHTO MASH criteria is tracked by the ',
      h(
        'a',
        { href: 'https://safety.fhwa.dot.gov/roadway_dept/countermeasures/reduce_crash_severity/', target: '_blank', rel: 'noopener noreferrer' },
        'FHWA Office of Safety roadside hardware program',
      ),
      ', which maintains the current list of federally eligible barriers, crash cushions, and end treatments for use on the National Highway System.',
    ),
    h('h2', null, 'What is the role of flaggers and flagger PPE?'),
    h(
      'p',
      null,
      'Flaggers are workers who manually direct traffic. They wear high-visibility safety apparel, use a STOP/SLOW paddle or other hand-signaling device, and stand where drivers can clearly see them. Check the project spec for the apparel class. Never allow a flagger to stand in an active traffic lane without advance warning signage and sufficient buffer.',
    ),
    h(
      'p',
      null,
      'See ',
      h(
        'a',
        { href: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.201', target: '_blank', rel: 'noopener noreferrer' },
        'OSHA 1926.201',
      ),
      ' for the full requirement.',
    ),
  ),
  faqs: [
    {
      q: 'Who decides which MUTCD devices I need for my job?',
      a: 'Your state DOT, the public agency owning the roadway, or a licensed professional engineer. For private work (parking lots, driveways) some jurisdictions have less stringent requirements, but highway and public road work always requires MUTCD compliance.',
    },
    {
      q: 'Do I need a license or certification to set up a MUTCD work zone?',
      a: 'Not always. Many contractors learn by doing, but hiring a certified Traffic Control Supervisor or ordering a plan from a traffic engineer reduces liability and ensures compliance. Some states require specific credentials.',
    },
    {
      q: 'Can I use cones alone for a road closure?',
      a: 'Not to close a road. The MUTCD says Type III barricades should be used for that, with signs. Cones are channelizing devices for tapers and lane lines, and cones of 28 inches or taller can be used on high-speed roads. A lane closure also needs advance warning signs, and sometimes an arrow board, as shown in the traffic control plan.',
    },
    {
      q: 'What is the difference between Type I, II, and Type III barricades?',
      a: 'Type I has one rail, Type II has two, and Type III has three longer rails. On high-speed roads the MUTCD calls for Type II or III, and Type III should be used to close a road. Type I suits low-speed work.',
    },
    {
      q: 'Do all traffic control devices have to be reflective?',
      a: 'Devices used at night have to be retroreflective or lighted. Cones used only in daytime do not need reflective bands. The project spec may name a sheeting type.',
    },
    {
      q: 'Can I replace a flagger with an AFAD to save labor?',
      a: 'Only if your job has single-lane traffic and the AFAD operator has an unobstructed view of approaching traffic. MUTCD Section 6E.04 limits AFADs to one-lane scenarios and requires trained operation.',
    },
  ],
  relatedProducts: [
    { label: 'Traffic Cones', path: '/traffic-cones-for-sale' },
    { label: 'Type III Barricades', path: '/barricades' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
    { label: 'Roll-Up Signs', path: '/work-zone-signs' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: ['automated-flagger-assistance-device-afad-guide'],
}
