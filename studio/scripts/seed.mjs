// Migration / seed script.
// Generates an NDJSON file that imports all current site CONFIG + I18N values
// into Sanity as initial documents. Run once after schemas are deployed.
//
// Usage:
//   cd ~/forward-group-website/studio
//   npx sanity login                                  # if not yet
//   node scripts/seed.mjs                              # writes seed.ndjson
//   npx sanity dataset import seed.ndjson production   # imports

import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {dirname, join} from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))

let keyCounter = 0
const k = () => `key_${(++keyCounter).toString(36)}`

// Helper builders
const ls = (en, vi = '') => ({_type: 'localizedString', en, vi})
const lt = (en, vi = '') => ({_type: 'localizedText', en, vi})
const arr = (items) => items.map((item) => ({_key: k(), ...item}))

// === DOCUMENTS ===

const heroSection = {
  _id: 'heroSection',
  _type: 'heroSection',
  tag: ls('Forward — culture in motion'),
  line1: ls('Sound.'),
  line2: ls('Capital.'),
  line3: ls('Forward.'),
  body: lt(
    "Forward Group is the master identity behind a family of creative marketers and fin-tech lovers — from record labeling, media ecosystem and transparent fintech infrastructure — operating with one philosophy: always evolving, always creating, always in motion.",
  ),
  ctaPrimary: ls('Explore the divisions'),
  ctaGhost: ls('Start a conversation'),
}

const aboutSection = {
  _id: 'aboutSection',
  _type: 'aboutSection',
  tag: ls('01 — About'),
  headline1: ls('Two crafts.'),
  headline2: ls('One discipline.'),
  body1: lt(
    "Forward Group operates at the intersection of two industries that rarely speak the same language — music/media and finance — and translates between them with precision.",
  ),
  body2: lt(
    "On one side, we run a transparent and passionate label: acquiring repertoire, publishing, royalties handling, and amplifying artists with the editorial care of a boutique imprint and the reach of a global distribution network.",
  ),
  body3: lt(
    "On the other, we build fintech: payment rails, royalty accounting, and capital products engineered to move money the way music actually moves — fast, attributed, and traceable to the source.",
  ),
  stats: arr([
    {number: '+50', label: ls('Artists signed')},
    {number: '12M', label: ls('Streams routed')},
    {number: '99.8%', label: ls('Settlement accuracy')},
    {number: '24/7', label: ls('Payment uptime')},
  ]),
}

const servicesSection = {
  _id: 'servicesSection',
  _type: 'servicesSection',
  tag: ls('02 — Divisions'),
  headline1: ls('What we'),
  headline2: ls('do.'),
  labelDivision: {
    eyebrow: ls('/ Forward Label'),
    title: ls('A label built for artists who own their masters.'),
    body: lt('From signing to mastering to global release — full-stack label services designed around the artist, not the catalog.'),
    bullets: arr([
      ls('A&R and artist development'),
      ls('Distribution to 150+ DSPs worldwide'),
      ls('Sync licensing and rights administration'),
      ls('Marketing and audience strategy'),
    ]),
  },
  techDivision: {
    eyebrow: ls('/ Forward Tech'),
    title: ls('Financial infrastructure for the music economy.'),
    body: lt('Payment rails, royalty engines, and capital products engineered for an industry where every stream is a micro-transaction.'),
    bullets: arr([
      ls('Royalty accounting and settlement'),
      ls('Artist advance and capital products'),
      ls('Multi-party payment splits'),
      ls('Compliance and reporting tooling'),
    ]),
  },
}

const contactSection = {
  _id: 'contactSection',
  _type: 'contactSection',
  tag: ls('03 — Contact'),
  headline1: ls('Move'),
  headline2: ls('forward.'),
  body: lt("Whether you're an artist, a label, a joint ventures founder, an investor, or simply a music lover — start here. We answer within one business day."),
  labels: {
    email: ls('Email'),
    whatsapp: ls('WhatsApp'),
    office: ls('Office'),
  },
}

const worksSection = {
  _id: 'worksSection',
  _type: 'worksSection',
  tag: ls("Works — what we've built"),
  headline1: ls('Things'),
  headline2: ls('in motion.'),
  intro: lt("A snapshot of projects we've produced, soundtracks we've acquired, partners moving alongside us, and what's coming next."),
  browseLabel: ls('Browse'),
  categoryShows: ls('Shows'),
  categoryMusics: ls('Musics'),
  categoryUpcoming: ls('Upcoming projects'),
  partners: {
    tag: ls('/ 01 — Our partners'),
    headline: ls('Moving alongside us.'),
    body: lt('DSPs, distributors, sync agencies, payment partners, and the studios and venues that host the work. The list grows quietly.'),
  },
  projects: {
    tag: ls("/ 02 — Projects we've produced"),
    headline: ls('Original work, end-to-end.'),
    body: lt('From single tracks to full EPs to long-form audio formats — we produce alongside our artists, with full creative control retained at the source.'),
    pressLabel: ls('In the news'),
  },
  soundtracks: {
    tag: ls("/ 03 — Soundtracks we've acquired"),
    headline: ls('A living catalog.'),
    body: lt('Repertoire acquired from emerging and established artists alike — held with transparent splits, accountable royalty handling, and clear sync pathways for media partners.'),
    stats: arr([
      {number: '340+', label: ls('Tracks acquired')},
      {number: '22hr', label: ls('Catalog runtime')},
      {number: '12', label: ls('Sync placements')},
      {number: '99.8%', label: ls('Royalty accuracy')},
    ]),
  },
  upcoming: {
    tag: ls('/ 04 — Upcoming'),
    headline: ls("What's next."),
    body: lt("Releases, partnerships, and product launches we're preparing. Always in motion — never quite arrived."),
    stats: arr([
      {number: '11', label: ls('In pipeline')},
      {number: 'Q3', label: ls('Next launch window')},
      {number: '4', label: ls('Partner studios')},
      {number: '3/qtr', label: ls('Release cadence')},
    ]),
  },
}

const peopleSection = {
  _id: 'peopleSection',
  _type: 'peopleSection',
  tag: ls('People — who we are'),
  headline1: ls('The'),
  headline2: ls('team behind it.'),
  intro: lt('Founders, division leads, and the operators making the work happen.'),
  foundersTag: ls('/ 01 — Founders'),
  teamTag: ls('/ 02 — Team heads'),
}

const siteSettings = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  brand: {name: 'Forward Group', legalName: 'Forward Originals JSC'},
  peopleEnabled: false,
  contact: {
    email: 'hello@fworiginals.vn',
    whatsappNumber: '84000000000',
    whatsappDisplay: '+84 000 000 000',
    addressFull: 'La Sen Building, 4th fl.\n104A Xuan Thuy st., An Khanh wd.\nHo Chi Minh City, Vietnam, 700000',
    addressShort: 'La Sen Building, 104A Xuan Thuy st., HCMC',
  },
  chat: {
    messengerHandle: 'forwardgroup',
    whatsappNumber: '84000000000',
    telegramHandle: 'forwardgroup',
  },
  socialsGroup: {_type: 'divisionSocials', facebook: 'https://facebook.com/forwardgroup', instagram: 'https://instagram.com/forwardgroup', linkedin: 'https://linkedin.com/company/forwardgroup', youtube: 'https://youtube.com/@forwardgroup', tiktok: 'https://tiktok.com/@forwardgroup'},
  socialsLabel: {_type: 'divisionSocials', facebook: 'https://facebook.com/forwardlabel', instagram: 'https://instagram.com/forwardlabel', linkedin: 'https://linkedin.com/company/forwardlabel', youtube: 'https://youtube.com/@forwardlabel', tiktok: 'https://tiktok.com/@forwardlabel'},
  socialsMedia: {_type: 'divisionSocials', facebook: 'https://facebook.com/forwardmedia', instagram: 'https://instagram.com/forwardmedia', linkedin: 'https://linkedin.com/company/forwardmedia', youtube: 'https://youtube.com/@forwardmedia', tiktok: 'https://tiktok.com/@forwardmedia'},
  socialsTech: {_type: 'divisionSocials', facebook: 'https://facebook.com/forwardtech', instagram: 'https://instagram.com/forwardtech', linkedin: 'https://linkedin.com/company/forwardtech', youtube: 'https://youtube.com/@forwardtech', tiktok: 'https://tiktok.com/@forwardtech'},
}

const uiStrings = {
  _id: 'uiStrings',
  _type: 'uiStrings',
  footer: {
    tagline1: ls('Sound. Capital. Forward.'),
    tagline2: ls('Always evolving, always creating, always in motion.'),
    contactLabel: ls('Get in touch'),
    copyright: ls('© 2025 Forward Originals JSC. All rights reserved.'),
    socialsGroupLabel: ls('Forward Group'),
    socialsLabelLabel: ls('Forward Label'),
    socialsMediaLabel: ls('Forward Media'),
    socialsTechLabel: ls('Forward Tech'),
  },
  chat: {
    title: ls('How can we help?'),
    messengerTitle: ls('Messenger'),
    messengerMeta: ls('Chat via Facebook'),
    whatsappTitle: ls('WhatsApp'),
    whatsappMeta: ls('Direct message'),
    telegramTitle: ls('Telegram'),
    telegramMeta: ls('Direct message'),
    aiTitle: ls('AI Assistant'),
    aiMeta: ls('Trained on Forward Group'),
    aiGreeting: lt("Hi 👋 I'm Forward Group's AI assistant. Ask me anything about our divisions, services, or how to get in touch."),
    aiPlaceholder: ls('Ask anything…'),
    aiDisclaimer: lt('AI responses may contain inaccuracies. For specifics, email or message us directly.'),
  },
  form: {
    name: ls('Name'),
    namePlaceholder: ls('Your name'),
    email: ls('Email'),
    emailPlaceholder: ls('you@company.com'),
    interest: ls("I'm interested in"),
    interestLabelOption: ls('Forward Label — music services'),
    interestTechOption: ls('Forward Tech — fintech partnership'),
    interestInvestOption: ls('Investment / capital'),
    interestOtherOption: ls('Other'),
    message: ls('Message'),
    messagePlaceholder: ls('Tell us a bit...'),
    submit: ls('Send message'),
  },
  placeholders: {
    cover: ls('Cover placeholder'),
    photo: ls('Photo placeholder'),
    follow: ls('Follow'),
  },
  nav: {
    about: ls('About'),
    divisions: ls('Divisions'),
    works: ls('Works'),
    people: ls('People'),
    contact: ls('Contact'),
    cta: ls('Get in touch'),
  },
}

// === Repeatable documents ===

const projects = [
  {
    _id: 'project-placeholder-1',
    _type: 'project',
    title: ls('Project Title One'),
    tag: ls('Production'),
    summary: lt('Lorem ipsum description of the work, the artist collaboration, and the creative direction taken.'),
    coverGradient: 1,
    stats: arr([
      {value: '2.1M', label: ls('Streams')},
      {value: '8', label: ls('Tracks')},
      {value: '2024', label: ls('Year')},
    ]),
    socials: {facebook: '#', instagram: '#', tiktok: '#', youtube: '#'},
    order: 1,
  },
  {
    _id: 'project-placeholder-2',
    _type: 'project',
    title: ls('Project Title Two'),
    tag: ls('EP'),
    summary: lt('Lorem ipsum description of the work, the artist collaboration, and the creative direction taken.'),
    coverGradient: 2,
    stats: arr([
      {value: '1.4M', label: ls('Streams')},
      {value: '5', label: ls('Tracks')},
      {value: '2024', label: ls('Year')},
    ]),
    socials: {facebook: '#', instagram: '#', tiktok: '#'},
    order: 2,
  },
  {
    _id: 'project-placeholder-3',
    _type: 'project',
    title: ls('Project Title Three'),
    tag: ls('Single'),
    summary: lt('Lorem ipsum description of the work, the artist collaboration, and the creative direction taken.'),
    coverGradient: 3,
    stats: arr([
      {value: '850K', label: ls('Streams')},
      {value: '1', label: ls('Tracks')},
      {value: '2023', label: ls('Year')},
    ]),
    socials: {facebook: '#', instagram: '#', youtube: '#'},
    order: 3,
  },
]

const partners = Array.from({length: 8}, (_, i) => ({
  _id: `partner-placeholder-${i + 1}`,
  _type: 'partner',
  name: `Partner ${i + 1}`,
  order: i + 1,
}))

const press = [
  {_id: 'pressItem-placeholder-1', _type: 'pressItem', outlet: 'Outlet 1', title: ls('Forward Group launches transparent label initiative'), date: 'Sep 2024', url: '#', order: 1},
  {_id: 'pressItem-placeholder-2', _type: 'pressItem', outlet: 'Outlet 2', title: ls('How fintech rails reshape music royalty payments'), date: 'Aug 2024', url: '#', order: 2},
  {_id: 'pressItem-placeholder-3', _type: 'pressItem', outlet: 'Outlet 3', title: ls('Sound. Capital. Forward — a new playbook'), date: 'Jul 2024', url: '#', order: 3},
  {_id: 'pressItem-placeholder-4', _type: 'pressItem', outlet: 'Outlet 4', title: ls('Vietnam-based holding co. bridges music & finance'), date: 'Jun 2024', url: '#', order: 4},
]

const founders = [
  {_id: 'person-founder-1', _type: 'person', role_type: 'founder', name: 'Founder Name 1', role: ls('Co-founder & CEO'), bio: lt('Brief biographical introduction. Replace with founder description, background, and what they care about most. Two or three sentences works well here.'), order: 1},
  {_id: 'person-founder-2', _type: 'person', role_type: 'founder', name: 'Founder Name 2', role: ls('Co-founder & CCO'), bio: lt('Brief biographical introduction. Replace with founder description, background, and what they care about most. Two or three sentences works well here.'), order: 2},
]

const teamHeads = [
  {_id: 'person-team-1', _type: 'person', role_type: 'teamHead', name: 'Team Lead 1', role: ls('Head of Label'), bio: lt('Short one-line description.'), order: 1},
  {_id: 'person-team-2', _type: 'person', role_type: 'teamHead', name: 'Team Lead 2', role: ls('Head of Tech'), bio: lt('Short one-line description.'), order: 2},
  {_id: 'person-team-3', _type: 'person', role_type: 'teamHead', name: 'Team Lead 3', role: ls('Head of Media'), bio: lt('Short one-line description.'), order: 3},
  {_id: 'person-team-4', _type: 'person', role_type: 'teamHead', name: 'Team Lead 4', role: ls('Head of Talents'), bio: lt('Short one-line description.'), order: 4},
]

const worksItems = [
  // Shows
  {_id: 'worksItem-shows-1', _type: 'worksItem', category: 'shows', title: ls('Show Title 1'), meta: ls('2024'), order: 1},
  {_id: 'worksItem-shows-2', _type: 'worksItem', category: 'shows', title: ls('Show Title 2'), meta: ls('2024'), order: 2},
  {_id: 'worksItem-shows-3', _type: 'worksItem', category: 'shows', title: ls('Show Title 3'), meta: ls('2023'), order: 3},
  {_id: 'worksItem-shows-4', _type: 'worksItem', category: 'shows', title: ls('Show Title 4'), meta: ls('2023'), order: 4},
  // Musics
  {_id: 'worksItem-musics-1', _type: 'worksItem', category: 'musics', title: ls('Music Title 1'), meta: ls('Single · 2024'), order: 1},
  {_id: 'worksItem-musics-2', _type: 'worksItem', category: 'musics', title: ls('Music Title 2'), meta: ls('EP · 2024'), order: 2},
  {_id: 'worksItem-musics-3', _type: 'worksItem', category: 'musics', title: ls('Music Title 3'), meta: ls('Single · 2024'), order: 3},
  {_id: 'worksItem-musics-4', _type: 'worksItem', category: 'musics', title: ls('Music Title 4'), meta: ls('Album · 2023'), order: 4},
  {_id: 'worksItem-musics-5', _type: 'worksItem', category: 'musics', title: ls('Music Title 5'), meta: ls('EP · 2023'), order: 5},
  {_id: 'worksItem-musics-6', _type: 'worksItem', category: 'musics', title: ls('Music Title 6'), meta: ls('Single · 2023'), order: 6},
  {_id: 'worksItem-musics-7', _type: 'worksItem', category: 'musics', title: ls('Music Title 7'), meta: ls('Single · 2023'), order: 7},
  {_id: 'worksItem-musics-8', _type: 'worksItem', category: 'musics', title: ls('Music Title 8'), meta: ls('EP · 2022'), order: 8},
  // Upcoming
  {_id: 'worksItem-upcoming-1', _type: 'worksItem', category: 'upcoming', title: ls('Upcoming Title 1'), meta: ls('Q3 2025'), order: 1},
  {_id: 'worksItem-upcoming-2', _type: 'worksItem', category: 'upcoming', title: ls('Upcoming Title 2'), meta: ls('Q4 2025'), order: 2},
  {_id: 'worksItem-upcoming-3', _type: 'worksItem', category: 'upcoming', title: ls('Upcoming Title 3'), meta: ls('Q1 2026'), order: 3},
]

// === Output ===

const allDocs = [
  heroSection,
  aboutSection,
  servicesSection,
  contactSection,
  worksSection,
  peopleSection,
  siteSettings,
  uiStrings,
  ...projects,
  ...partners,
  ...press,
  ...founders,
  ...teamHeads,
  ...worksItems,
]

const ndjson = allDocs.map((d) => JSON.stringify(d)).join('\n') + '\n'
const outPath = join(__dirname, '..', 'seed.ndjson')
writeFileSync(outPath, ndjson, 'utf8')

console.log(`✓ Wrote ${allDocs.length} documents to ${outPath}`)
console.log(`  ${allDocs.filter((d) => !d._id.includes('-')).length} singletons`)
console.log(`  ${projects.length} projects, ${partners.length} partners, ${press.length} press items`)
console.log(`  ${founders.length + teamHeads.length} people, ${worksItems.length} works items`)
console.log()
console.log('Next: npx sanity dataset import seed.ndjson production --replace')
