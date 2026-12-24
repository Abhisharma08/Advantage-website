/**
 * Human-reviewed migration mapping. Everything here is a *classification* of existing source
 * content (no new business facts). Items marked `verify` are recorded as review tasks.
 */

export const SERVICE_GROUPS = [
  {
    key: 'retail-branding',
    name: 'Retail Branding',
    hubPath: '/retail-branding-agency-in-india',
    order: 10,
    icon: 'store',
    sourceMenuLabel: 'Retail Branding',
  },
  {
    key: 'brand-activation',
    name: 'Brand Activation',
    hubPath: '/brand-activation-services',
    order: 20,
    icon: 'users',
    sourceMenuLabel: 'Brand Activation',
  },
  {
    key: 'outdoor-ads',
    name: 'Outdoor Ads',
    hubPath: '/outdoor-advertising-agency-bangalore',
    order: 30,
    icon: 'billboard',
    sourceMenuLabel: 'Outdoor Ads',
  },
] as const

/** Articles that describe a specific client campaign (listed under Our Work, keep /blog URLs). */
export const CAMPAIGN_STORIES: Record<string, { client: string; services: string[] }> = {
  'ad-vantage-blueprint-for-karunya-university-brand-transformation': { client: 'Karunya University', services: ['/outdoor-hoarding-advertising'] },
  'advantage-boosts-slurrp-farms-reach-with-targeted-wet-sampling-campaign': { client: 'Slurrp Farm', services: ['/product-sampling-agency'] },
  'advantage-elevates-3m-car-care-brand-visibility-through-in-shop-branding': { client: '3M Car Care', services: ['/inshop-branding-services'] },
  'advantage-elevates-glampies-brand-awareness-through-targeted-rwa-digital-display-advertising': {
    client: 'Glampies',
    services: ['/apartments-advertising-in-india', '/society-activations-rwa-branding'],
  },
  'advantage-empowers-young-women-entrepreneurs-through-strategic-ground-activation': { client: 'Going to School', services: ['/brand-activation-services'] },
  'advantage-executes-a-high-impact-sampling-campaign-for-british-biologicals': { client: 'British Biologicals', services: ['/product-sampling-agency'] },
  'advantage-hero-motocorp-powering-the-asli-hero-movement': { client: 'Hero MotoCorp', services: ['/brand-activation-services'] },
  'advantage-jio-mart-driving-digital-commerce-through-whatsapp-shopping': { client: 'JioMart', services: ['/digital-brand-activation-services'] },
  'advantage-strengthens-tvs-credits-neighbourhood-presence-in-chennai-through-hyperlocal-brand-activation': {
    client: 'TVS Credit',
    services: ['/brand-activation-services', '/society-activations-rwa-branding'],
  },
  'amplifying-idfc-first-bharat-limited-reach-through-innovative-medical-pouch-advertising': { client: 'IDFC FIRST Bharat', services: ['/outdoor-advertising-agency-bangalore'] },
  'atoz-execution-ad-vantage-lights-up-sip-abacus-with-nationwide-flangee-board-branding': { client: 'SIP Abacus', services: ['/inshop-branding-services'] },
  'driving-buzz-ad-vantage-fuels-excitement-for-tvs-with-a-dynamic-on-ground-activation': { client: 'TVS Motor Company', services: ['/brand-activation-services'] },
  'empowering-learning-how-advantage-amplified-buddy-guru-brand-presence-in-bangalore': { client: 'Buddy Guru', services: ['/brand-activation-services'] },
  'empowering-spring-fit-a-nationwide-dealer-branding-transformation-by-advantage': { client: 'Springfit', services: ['/dealer-activation-services', '/retail-branding-agency-in-india'] },
  'flushing-the-competition-ad-vantage-elevates-toto-retail-presence-with-premium-branding': { client: 'TOTO', services: ['/retail-branding-agency-in-india'] },
  'how-advantage-strengthened-brand-identity-for-dr-mohans-diabetes-specialities-centre': {
    client: 'Dr. Mohan’s Diabetes Specialities Centre',
    services: ['/retail-branding-agency-in-india'],
  },
  'karunya-university-strengthens-its-brand-footprint-in-coimbatore-with-advantage': { client: 'Karunya University', services: ['/outdoor-hoarding-advertising'] },
  'strengthening-hero-motocorps-bond-with-mechanics-he-mechanic-pgm-meeting-campaign': { client: 'Hero MotoCorp', services: ['/dealer-activation-services'] },
}

/** Insight articles → related services (keyword classification; review). */
export const INSIGHT_SERVICES: Array<[RegExp, string[]]> = [
  [/metro/, ['/metro-advertising', '/train-advertising-agency']],
  [/fos-agency|feet-on-street/, ['/feet-on-street-marketing-services']],
  [/brand-activation/, ['/brand-activation-services']],
  [/retail-activation/, ['/shop-to-shop-activity-marketing', '/dealer-activation-services']],
  [/taxi/, ['/cab-advertising-services']],
  [/outdoor-advertising/, ['/outdoor-advertising-agency-bangalore', '/outdoor-hoarding-advertising']],
  [/retail|showroom|in-store|store/, ['/retail-branding-agency-in-india', '/inshop-branding-services']],
  [/branding-agency/, ['/retail-branding-agency-in-india']],
]

/** Client logo files → display names. Names come from logo alt/filenames on the source; verify spelling. */
export const CLIENT_LOGOS: Record<string, string> = {
  vegacity: 'Vega City',
  virgo_logo: 'Virgo',
  agrimlogo: 'Agrim',
  ariseNshine: 'Arise N Shine',
  continental: 'Continental',
  // ei (Empire Interior Products) removed at AD Vantage's request on 2026-12-24; the CMS record is
  // kept as Rejected (hidden).
  hearzap: 'HearZap',
  hewlet: 'Hewlett Packard Enterprise',
  hikoki: 'HiKOKI',
  hul: 'HUL',
  'jbl-logo': 'JBL',
  nbc: 'NBC',
  plumgood: 'Plumgood',
  raymond: 'Raymond',
  revolt: 'Revolt',
  taggd: 'Taggd',
  timken: 'Timken',
  tvs: 'TVS',
  wildbean: 'Wild Bean',
  wipro: 'Wipro',
  woodzon: 'Woodzon',
  wowmomo: 'Wow! Momo',
  jbm: 'JBM',
  ss: 'SS',
  examroom: 'ExamRoom',
}

/** Visible-label corrections approved by the master prompt (URL is preserved). */
export const TITLE_OVERRIDES: Record<string, { title?: string; navigationLabel?: string }> = {
  '/experimental-marketing-agency-in-india': { navigationLabel: 'Experiential Marketing' },
}

/** Paths whose source <title> was generic and needs a new, approved SEO title. */
export const GENERIC_SOURCE_TITLES = /^(Advan Integrated|AD Vantage)$/i
