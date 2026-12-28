import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "pink traffic cones" (500/mo, High comp, $5.50 bid).
 * Decision-tree structure: when pink is the right cone (incident response),
 * when it isn't, and why road work zones need orange.
 */
export const articlePinkTrafficConesGuide: Article = {
  slug: 'pink-traffic-cones-guide',
  title: 'Pink Traffic Cones: Where They Fit and When to Use Orange',
  excerpt:
    'Fluorescent pink cones show up at some incident scenes, events, and private sites. Road work zones need orange. Here is when pink makes sense and when it does not.',
  metaDescription:
    'Pink traffic cones: where they are used, why road work zones need orange cones under the MUTCD, and what to check before you buy pink for incident response.',
  primaryKeyword: 'pink traffic cones',
  secondaryKeywords: [
    'pink cones',
    'fluorescent pink cones',
    'incident response cones',
    'emergency cones',
    'pink-orange cones',
    'first responder cones',
  ],
  targetVolume: 500,
  datePublished: '2026-05-10',
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/pink-traffic-cones-guide.webp',
  heroAlt: 'Faded pink and purple cones joined by rope at sunset',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Pink traffic cones are used by some fire, police, and EMS agencies at incident scenes, and by anyone who wants a different color on private property. ',
      h('strong', null, 'For road work zones, the MUTCD requires cones to be predominantly orange.'),
      ' Use orange for planned construction, lane closures, and utility work. If your agency wants pink for incident response, check its policy and the current MUTCD first. Below is a quick decision list and what to carry if you do both kinds of work.',
    ),

    h('h2', null, 'Quick decision tree'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Is it an unplanned incident? '), 'Follow your agency policy on cone color. Some agencies use pink at crash scenes, vehicle fires, and hazmat calls. Orange is the safe default.'),
      h('li', null, h('strong', null, 'Was the work zone planned and submitted via a TCP? '), 'Use orange.'),
      h('li', null, h('strong', null, 'Mixed scene (planned work that became an incident)? '), 'Default to orange unless an emergency responder takes command of the scene.'),
      h('li', null, h('strong', null, 'Sports drill / coaching / non-roadway? '), 'Pink is fine — the work-zone color rule is about roads.'),
    ),

    h('h2', null, 'Why some responders use pink'),
    h(
      'p',
      null,
      'Some police, fire, and EMS agencies want a way to tell a crash scene apart from a planned construction zone. A different cone color is one way to do it. That is an agency choice, so check the agency policy and the current MUTCD before you rely on pink cones on a public road.',
    ),
    h(
      'p',
      null,
      'The reasoning: an arriving driver who sees orange cones expects "construction ahead, slow down" — but that mental model can be a poor fit for an incident scene where the lane closure is sudden, the geometry is irregular, and personnel are exposed in unexpected places. Pink signals a different mental model: "something happened here, get extra cautious."',
    ),

    h('h2', null, 'Where pink cones are used'),
    h('h3', null, 'Crash scene investigations'),
    h(
      'p',
      null,
      'Some fire, EMS, and police teams use pink cones to mark vehicle positions, evidence, and worker exclusion zones during a crash investigation. Pink also helps photographic documentation — markers stand out against the orange-leaning palette of typical road backgrounds.',
    ),
    h('h3', null, 'Vehicle fires and hazmat'),
    h(
      'p',
      null,
      'Pink cones can mark the exclusion zone perimeter and command-post staging during fire and hazmat response. The color cues civilian drivers that this is not normal road work and to expect non-standard behavior on the scene.',
    ),
    h('h3', null, 'Downed-tree and weather emergencies'),
    h(
      'p',
      null,
      'After a storm, when crews respond to a downed tree or live-wire situation some agencies set out pink cones. Once the situation changes from an emergency to a planned cleanup, use orange.',
    ),
    h('h3', null, 'Tow truck and recovery operations'),
    h(
      'p',
      null,
      'Some tow operators use pink cones to mark a recovery area on the shoulder. Ask the police agency in charge of the scene what color it wants.',
    ),

    h('h2', null, 'When pink is the WRONG cone (and what to use instead)'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Scenario'),
            h('th', { className: 'text-left p-2 border-b' }, 'Use this'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Lane closure for paving'), h('td', { className: 'p-2' }, 'Fluorescent orange (28 or 36 in)')),
          h('tr', null, h('td', { className: 'p-2' }, 'Utility excavation in the right-of-way'), h('td', { className: 'p-2' }, 'Fluorescent orange')),
          h('tr', null, h('td', { className: 'p-2' }, 'Long-duration construction'), h('td', { className: 'p-2' }, 'Fluorescent orange + drums')),
          h('tr', null, h('td', { className: 'p-2' }, 'School zone'), h('td', { className: 'p-2' }, 'Orange cones for road work; yellow-green is a school warning sign color')),
          h('tr', null, h('td', { className: 'p-2' }, 'Parking lot or private property'), h('td', { className: 'p-2' }, 'Orange, or another color the owner chooses')),
          h('tr', null, h('td', { className: 'p-2' }, 'Crash scene investigation'), h('td', { className: 'p-2' }, 'Per agency policy: pink or orange')),
        ),
      ),
    ),

    h('h2', null, 'Who should buy pink cones'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Fire departments. '), 'Vehicle fire and rescue scenes.'),
      h('li', null, h('strong', null, 'EMS agencies. '), 'Pink at the patient-loading area separates the EMS scene from any nearby road-construction zone.'),
      h('li', null, h('strong', null, 'Police traffic units. '), 'Exclusion zones at crash scenes, where the agency uses pink.'),
      h('li', null, h('strong', null, 'Tow operators. '), 'Recovery operations on shoulders and ROW.'),
      h('li', null, h('strong', null, 'Highway maintenance crews. '), 'For incident response, not for planned maintenance.'),
    ),
    h(
      'p',
      null,
      'A typical fire department or EMS agency stocks 12–24 pink cones per response unit. They live in the apparatus, deploy on scene, and recover when the incident clears.',
    ),

    h('h2', null, 'Sizes and reflective collars'),
    h(
      'p',
      null,
      'Pink cones come in the common sizes: 18, 28, and 36 inches. On the road at night, plan on the MUTCD cone layout (Section 6K.03, 11th edition): at least 28 inches tall, with a 6-inch and a 4-inch white band, or lighted. A 28-inch pink cone weighing about 7 lb typically costs slightly more than the orange equivalent because the production volume is smaller. Reflective collars are usually high-intensity prismatic; some vendors offer a "incident command" variant with a fluorescent pink cone body and lime-yellow reflective collar for daytime/nighttime mixed visibility.',
    ),

    h('h2', null, 'Watch out for these mistakes'),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Pink on a planned closure. '),
        'A planned road work zone needs cones that are predominantly orange. Pink cones do not meet that rule.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Mixing pink and orange in the same scene. '),
        'Once an incident scene is established, keep the marking consistent. Mixing colors confuses arriving drivers about whether the geometry is incident or construction.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Pink cones with no reflective bands. '),
        'Incidents happen at night. Buy cones with white retroreflective bands, and ask the supplier for the sheeting type.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Faded pink. '),
        'Fluorescent pink fades in sunlight, as orange does. Store the cones under cover and replace them when the color washes out.',
      ),
    ),

    h('h2', null, 'What to buy if you operate in both categories'),
    h(
      'p',
      null,
      'A road contractor who occasionally responds to incidents (a tow operator, a DOT maintenance crew, a utility company on emergency call-outs) usually carries both colors:',
    ),
    h(
      'ul',
      null,
      h('li', null, '20–30× fluorescent orange 28-inch cones for scheduled work'),
      h('li', null, '12× fluorescent pink 28-inch cones in a separate rack for incident response'),
      h('li', null, 'Truck or apparatus-mounted storage clearly labeled by color so the wrong cone never lands on the wrong scene'),
    ),
  ),
  faqs: [
    {
      q: 'Do pink traffic cones meet the MUTCD?',
      a: 'Not for road work zones. The MUTCD requires cones there to be predominantly orange. For incident response, check the agency policy and the current MUTCD.',
    },
    {
      q: 'Can a contractor use pink cones on a regular work zone?',
      a: 'No. Cones in a road work zone must be predominantly orange under the MUTCD, so use orange.',
    },
    {
      q: 'Why do some emergency crews use pink cones?',
      a: 'To distinguish unplanned incident scenes (crashes, fires, hazmat, downed trees) from planned construction. Drivers approaching orange expect construction patterns; a different color can signal that something unplanned has happened. It is an agency choice.',
    },
    {
      q: 'Do I need different reflective sheeting on pink cones?',
      a: 'Plan on the same white bands as an orange cone: a 6-inch band near the top and a 4-inch band below it on 28 to 36 inch cones. The MUTCD cone section names no ASTM sheeting type. The pink cone body uses fluorescent dye that also fades under UV exposure.',
    },
    {
      q: 'Can fire and police buy pink cones now?',
      a: 'They can buy them. Whether to use them on a public road depends on the agency policy and the current MUTCD. Stock per response unit is typically 12–24 cones. Some agencies keep a small orange backup for situations where their crew is supporting a planned road-construction operation.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Site Map Planner', path: '/tools/cone-taper-calculator' },
  ],
  relatedArticles: [
    'orange-cones-explained',
    'road-cones-vs-traffic-cones',
    'official-traffic-control-device-mutcd',
  ],
}
