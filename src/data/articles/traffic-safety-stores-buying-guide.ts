import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "traffic safety stores" (~5000/mo, High comp, $36.00 bid).
 * Decision-tree structure — walks a buyer through the question of where
 * to buy traffic safety equipment (national chain vs. regional supplier
 * vs. catalog-only vs. local with delivery), with a checklist for vetting
 * any vendor. High commercial intent — bid is the highest in the cluster.
 */
export const articleTrafficSafetyStoresBuyingGuide: Article = {
  slug: 'traffic-safety-stores-buying-guide',
  title: 'Traffic Safety Stores: How to Pick a Supplier (Decision Tree for Contractors)',
  excerpt:
    'Traffic safety gear comes from four types of supplier, and each suits a different kind of job. Here is a decision tree for choosing one, plus a 12-point vetting checklist.',
  metaDescription:
    'Traffic safety stores compared: national catalog, regional distributor, big-box retail, and local supplier.',
  primaryKeyword: 'traffic safety stores',
  secondaryKeywords: [
    'traffic safety supply',
    'traffic safety equipment supplier',
    'where to buy traffic cones',
    'traffic safety warehouse',
    'work zone supply store',
    'traffic control supplier',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-03',
  readMinutes: 9,
  heroImage: '/photos/blog/traffic-safety-stores-buying-guide.webp',
  heroAlt: 'Orange safety vests and blue hard hats hanging on a rack',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'The lowest item price is not always the lowest cost when you buy traffic safety gear. ',
      h('strong', null, 'Total landed cost (item + shipping + lead time) is what determines the real price'),
      '. This guide is a decision tree: answer a few questions about your job, and you will know which type of supplier fits before you compare prices.',
    ),

    h('h2', null, 'Step 1 — Answer four questions about the job'),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'When do you need it?'), ' Right away, this week, or as stocking inventory?'),
      h('li', null, h('strong', null, 'How big is the order?'), ' A few items, a full job package, pallet quantities, or a multi-pallet standing order?'),
      h('li', null, h('strong', null, 'Do you need MUTCD / state-DOT compliance paperwork?'), ' (MASH test reports, NCHRP-350 docs, retroreflectivity certs)'),
      h('li', null, h('strong', null, 'Do you need an installer or just gear?'), ' Some jobs (RRFB, in-street post installs, bury depths) need someone to come out.'),
    ),
    h(
      'p',
      null,
      'Your answers point you to one of four supplier types below. There is no universal best vendor — there is only the best one for your specific combination of speed, size, and compliance needs.',
    ),

    h('h2', null, 'Type 1: National catalog (wide selection)'),
    h(
      'p',
      null,
      'National catalogs carry a very wide range, including deep specialty inventory. Many orders ship by ground carrier from a central warehouse.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Best for:'), ' specialty / unusual gear (custom signs, exotic crash cushions, rare MUTCD codes)'),
      h('li', null, h('strong', null, 'Best for:'), ' inventory orders where lead time is not critical'),
      h('li', null, h('strong', null, 'Check first:'), ' the lead time, because gear may travel a long way'),
      h('li', null, h('strong', null, 'Check first:'), ' freight on bulky items (water-filled barriers, message boards), which can approach the item cost'),
    ),

    h('h2', null, 'Type 2: Regional distributor (mid-size warehouse, regional fleet)'),
    h(
      'p',
      null,
      'Regional traffic-control distributors operate one or two warehouses that serve a multi-state area, often with their own delivery trucks.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Best for:'), ' large standing orders where the regional fleet can deliver pallet quantities'),
      h('li', null, h('strong', null, 'Best for:'), ' state-route work that needs volume, with crash-test paperwork for the exact barrier models'),
      h('li', null, h('strong', null, 'Check first:'), ' minimum-order surcharges and freight if your order is small'),
      h('li', null, h('strong', null, 'Check first:'), ' whether your site is inside their delivery area'),
    ),

    h('h2', null, 'Type 3: Big-box and hardware retail (basics only)'),
    h(
      'p',
      null,
      'Hardware and home-improvement chains carry the basics, such as generic 28 in cones, Type I barricades, and basic warning signs, for store pickup.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Best for:'), ' a few basic items for a small job'),
      h('li', null, h('strong', null, 'Best for:'), ' a homeowner doing a one-time DIY project'),
      h('li', null, h('strong', null, 'Check first:'), ' base weight and sheeting grade, because many retail cones are not built for travel-lane use on public roads'),
      h('li', null, h('strong', null, 'Check first:'), ' how many units the store has, because traffic control items are a small part of its range'),
    ),

    h('h2', null, 'Type 4: Local traffic-control supplier'),
    h(
      'p',
      null,
      'Local suppliers specialize in traffic-control gear and work from a yard within driving distance of the jobsite.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Best for:'), ' orders that combine several items, such as cones, an arrow board, and a sign package'),
      h('li', null, h('strong', null, 'Best for:'), ' bulky items, where a short haul can keep freight down'),
      h('li', null, h('strong', null, 'Check first:'), ' MASH paperwork and sheeting grade, the same as with any other seller'),
      h('li', null, h('strong', null, 'Check first:'), ' specialty items, which may only be available from a national catalog'),
      h('li', null, h('strong', null, 'Check first:'), ' whether your jobsite is inside their delivery area'),
    ),

    h('h2', null, 'The 12-point vendor vetting checklist'),
    h(
      'p',
      null,
      'Before you place a sizable order with any traffic safety store, run this checklist:',
    ),
    h(
      'ol',
      null,
      h('li', null, 'Does the supplier carry MASH or NCHRP-350 paperwork on barriers / crash cushions?'),
      h('li', null, 'What is the actual sheeting grade on signs (Engineer / High-Intensity Prismatic / Diamond)?'),
      h('li', null, 'What is the cone base material and weight (rubber, recycled-rubber, virgin PVC, weight in pounds)?'),
      h('li', null, 'Will they substitute brands without telling you, or do you get exactly what you ordered?'),
      h('li', null, 'What is the realistic lead time for these exact items, not the website default?'),
      h('li', null, 'How is freight calculated? (Flat rate, dim weight, or actual?)'),
      h('li', null, 'Is there a minimum order? A small-order surcharge?'),
      h('li', null, 'What is the return policy if you over-order or get the wrong item?'),
      h('li', null, 'Will they hold inventory for a regular customer (call-off orders)?'),
      h('li', null, 'Do they have a real phone number with a real person, or only an order portal?'),
      h('li', null, 'Can they deliver, or are you arranging your own pickup?'),
      h('li', null, 'Do they offer payment terms (net 30) or only credit-card-on-order?'),
    ),

    h('h2', null, 'Total landed cost: what to compare'),
    h(
      'p',
      null,
      'Say you need 20 cones, a Type III barricade pack, and 4 signs by a fixed date. The costs and risks to check differ by type of seller:',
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
          h('tr', null, h('th', { className: 'text-left p-2 border-b' }, 'Vendor type'), h('th', { className: 'text-left p-2 border-b' }, 'Cost to check'), h('th', { className: 'text-left p-2 border-b' }, 'Risk to check')),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'National catalog'), h('td', { className: 'p-2' }, 'Freight on bulky items'), h('td', { className: 'p-2' }, 'Transit time')),
          h('tr', null, h('td', { className: 'p-2' }, 'Regional distributor'), h('td', { className: 'p-2' }, 'Minimum-order surcharge'), h('td', { className: 'p-2' }, 'Delivery area')),
          h('tr', null, h('td', { className: 'p-2' }, 'Big-box retail'), h('td', { className: 'p-2' }, 'Your own pickup time'), h('td', { className: 'p-2' }, 'Missing items or specs')),
          h('tr', null, h('td', { className: 'p-2' }, 'Local supplier'), h('td', { className: 'p-2' }, 'Delivery charge'), h('td', { className: 'p-2' }, 'Range of specialty items')),
        ),
      ),
    ),
    h('p', null, 'A low item price does not help once freight and a missed deadline are added in. Compare the delivered total and the confirmed arrival date, not the unit price.'),

    h('h2', null, 'Red flags when calling a traffic safety store'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '"Standard MUTCD" with no spec sheet:'), ' ask for the spec sheet before you order, because the phrase alone tells you nothing about sheeting or base weight'),
      h('li', null, h('strong', null, '"We can drop-ship from a partner":'), ' lead time becomes the partner\'s lead time, and there may be an extra handling fee'),
      h('li', null, h('strong', null, '"All sales final on TTC equipment":'), ' fine for cones; bad for large orders where over-buying happens'),
      h('li', null, h('strong', null, 'Cannot give a delivery date until after payment:'), ' the seller may not control the stock'),
    ),

  ),
  faqs: [
    {
      q: 'What type of traffic safety store is best for contractors?',
      a: 'It depends on the job. National catalogs suit unusual specialty items. Regional distributors suit pallet quantities and standing orders. Hardware stores suit a few basic items. Local suppliers suit mixed or bulky orders. Answer the four questions in this guide before you compare prices.',
    },
    {
      q: 'Why can the cheapest traffic safety store cost more in total?',
      a: 'Item price is one of three line items in landed cost — the others are freight (significant on bulky TTC gear) and lead-time penalty (what a missed jobsite deadline costs you). A low item price can be outweighed by the other two, so compare delivered totals.',
    },
    {
      q: 'Can I buy MUTCD-compliant cones at a big-box hardware store?',
      a: 'Sometimes, but check the spec first. Many retail cones are fine for a driveway or a private jobsite but are not built for travel-lane use. Confirm the height, reflective sheeting grade, and base weight before you use one on a public road.',
    },
    {
      q: 'How do I vet a traffic safety supplier I have not used before?',
      a: 'Run the 12-point checklist in this guide before placing a sizable order — MASH paperwork, sheeting grade, base weights, brand-substitution policy, real lead time, freight calculation, return policy, and whether they answer the phone. Start with the first three, because they cover the specs an inspector looks at.',
    },
    {
      q: 'What affects the lead time from a traffic safety store?',
      a: 'Where the gear is held, how far it travels, and whether any item is made to order or shipped from a partner. Ask the supplier for the realistic lead time on your exact items, not the website default.',
    },
    {
      q: 'Do traffic safety stores deliver, or do I have to pick up?',
      a: 'It varies by type. Catalogs ship by ground carrier or freight. Regional distributors often deliver with their own trucks inside their area. Hardware stores are mainly pickup. Confirm delivery and freight before you place a large order, because bulky items like water-filled barriers and message boards cost more to move.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'traffic-cones-buying-guide',
    'safety-cones-buying-guide',
  ],
}
