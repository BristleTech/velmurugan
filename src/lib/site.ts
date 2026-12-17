/**
 * All page copy and data in one place. Empty strings are details still to be supplied.
 *
 * Edit this file to change what the landing page says: project details, nav
 * sections, plot data, highlights, amenities, map places and gallery photos.
 * Components import from here, so they never hard-code content themselves.
 */

/* ---------- Project details ---------- */

// Basic facts about the project. Fields left as '' show a "to be added / pending" placeholder on the page.
export const project = {
  name: 'Velmurugan',
  developer: 'Shri Gurukeshav Projects', // company name: logo, footer copyright
  // YouTube video of the site, shown in the Gallery section (id from youtu.be/<id>).
  video: { id: 'xaXW1LsbSU4', title: 'Velmurugan Layout, Sembakkam: site video' },
  city: 'Sembakkam, Tamil Nadu',
  address: 'Velmurugan Layout, Sembakkam, Tamil Nadu', // shown in the Location and Contact sections
  // Exact site location (the owner's Google Maps pin). Drives the map and the "Open in Google Maps" link.
  coords: { lat: 12.693845748901367, lng: 80.13004302978516 },
  phone: '', // e.g. '+91 98765 43210' — enables the Call button
  whatsapp: '', // number for wa.me links — enables the WhatsApp button
  rera: '', // RERA registration number
  socials: { YouTube: 'https://www.youtube.com/@ShriGurukeshavProjects-2', Instagram: '', Facebook: '' } as Record<string, string>, // network name → profile URL
}

// Page sections as [element id, nav label]. Drives the header nav, scroll-spy and footer links.
// Each id must match the `id` of a <section> in LandingPage.tsx.
export const sections = [
  ['home', 'Home'],
  ['about', 'About'],
  ['plots', 'Plots & Prices'],
  ['highlights', 'Highlights'],
  ['amenities', 'Amenities'],
  ['location', 'Location'],
  ['gallery', 'Gallery'],
  ['contact', 'Contact'],
] as const

/* ---------- Plots ---------- */

// Formats a size for display using Indian digit grouping, e.g. 1935 → "1,935 sq.ft.".
export const sizeLabel = (size: number) => `${size.toLocaleString('en-IN')} sq.ft.`
// Formats rupees with Indian digit grouping, e.g. 2515500 → "₹25,15,500".
export const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`
export type Status = 'Available' | 'Sold'

// One plot in the layout.
export type Plot = {
  number: string // plot number as printed on the layout ("01", "17", …)
  dims: string // frontage × depth in feet
  size: number // area in sq.ft.
  rate: number // price per sq.ft. in ₹
  facing: 'North' | 'East' | 'South' | 'West'
  road: string // width of the road the plot faces
  price: number // total price in ₹, as written on the owner's price sheet
  corner?: boolean // marked "C" on the sheet
  status: Status
}

// Whole layout: 23 plots, of which 6 are still available (owner's figures).
export const totalPlots = 23
export const availableCount = 6

// Plots from the owner's price sheet. The ticked plots (01, 07, 06) are sold.
// Totals are copied from the sheet as written.
export const plots: Plot[] = [
  { number: '17', dims: '29 × 65', size: 1935, rate: 1300, facing: 'West', road: '23.6 ft', price: 2515500, status: 'Available' },
  { number: '18', dims: '30 × 65', size: 1970, rate: 1300, facing: 'West', road: '23.6 ft', price: 2561000, status: 'Available' },
  { number: '21', dims: '41 × 50', size: 1966, rate: 1400, facing: 'East', road: '30 ft', price: 2752400, corner: true, status: 'Available' },
  { number: '22', dims: '31 × 67', size: 2039, rate: 1400, facing: 'East', road: '30 ft', price: 2854600, corner: true, status: 'Available' },
  { number: '03', dims: '30.5 × 45.5', size: 1387, rate: 1100, facing: 'South', road: '30 ft', price: 1525300, status: 'Available' },
  { number: '04', dims: '40 × 20.5', size: 1117, rate: 1050, facing: 'West', road: '30 ft', price: 1340400, status: 'Available' },
  { number: '01', dims: '25 × 47', size: 1117, rate: 1400, facing: 'East', road: '30 ft', price: 1563800, status: 'Sold' },
  { number: '07', dims: '20 × 38', size: 772, rate: 1300, facing: 'South', road: '30 ft', price: 1003600, status: 'Sold' },
  { number: '06', dims: '20 × 38', size: 786, rate: 1050, facing: 'East', road: '30 ft', price: 825300, status: 'Sold' },
]

export const availablePlots = plots.filter(p => p.status === 'Available')
export const smallestPlot = Math.min(...plots.map(p => p.size))
export const largestPlot = Math.max(...plots.map(p => p.size))

// Cards in the About section, one per size band, with how many plots in that band are still available.
// `image` is a photo key (see imageSrc below).
export const plotSizes = [
  { name: 'Compact plots', range: 'Up to 1,200 sq.ft.', min: 0, max: 1200, image: 'plots-avenue', copy: 'A sensible first plot for a two-storey family home.' },
  { name: 'Family plots', range: '1,200 – 2,000 sq.ft.', min: 1200, max: 2000, image: 'plots-lawn', copy: 'Room for a garden, a car porch and a home that can grow with the family.' },
  { name: 'Large plots', range: 'Over 2,000 sq.ft.', min: 2000, max: Infinity, image: 'plots-deck', copy: 'Generous space for an independent villa with open space around it.' },
].map(band => ({ ...band, available: availablePlots.filter(p => p.size > band.min && p.size <= band.max).length }))


/* ---------- Content ---------- */

// Distances from the site (owner's figures), as [place, value, unit].
// Must stay in the same order as `places` below (LocationExplorer pairs them by index).
export const times = [
  ['Sembakkam', 300, 'm'],
  ['Murugan Temple', 7, 'km'],
] as const

// "At a glance" strip under the hero, as [number, unit, label].
export const figures = [
  [totalPlots, '', 'Total plots'],
  [totalPlots - availableCount, '', 'Plots sold'],
  [availableCount, '', 'Plots available'],
  [times[0][1], times[0][2], 'To Sembakkam'],
  [times[1][1], times[1][2], 'To Murugan Temple'],
  [30, 'ft', 'Main road width'],
] as const

// Project Highlights cards, as [icon name, title, description]. Icon names come from Icon.tsx.
export const highlights = [
  ['road', 'Paved internal roads', 'Bitumen roads for everyday access.'],
  ['water', 'Underground drainage', 'Drainage routed below ground.'],
  ['tree', 'Tree-lined avenues', 'Planting along the internal streets.'],
  ['sun', 'Street lighting', 'Lighting along community routes.'],
  ['power', 'Water and power', 'Provision for utility connections.'],
  ['gate', 'Gated entry', 'A dedicated point of arrival.'],
  ['compass', 'Vastu-aware options', 'Plot orientations to review with your architect.'],
  ['file', 'Title verification', 'Request the documents for independent review.'],
] as const

// Amenities photo grid, as [caption, photo key]. The first and last get the larger tiles.
export const amenities = [
  ['Clubhouse', 'plots-club'],
  ['Central park', 'plots-park'],
  ['Kids’ play zone', 'play'],
  ['Jogging track', 'track'],
  ['Meditation deck', 'plots-deck'],
] as const

// Nearby places listed beside the location map. Same order as `times`.
export const places = [
  { icon: 'city', name: 'Sembakkam' },
  { icon: 'pin', name: 'Murugan Temple' },
] as const

// Gallery photos, as [title, photo key]. The first one is the large feature tile.
export const gallery = [
  ['Velmurugan from above', 'daylight'],
  ['A landscaped arrival', 'plots-entry'],
  ['Tree-lined avenues', 'plots-avenue'],
  ['The central green', 'plots-lawn'],
] as const

/* ---------- Images ---------- */

/** Intrinsic pixel sizes of the images in /public/velmurugan (others are 506 × 506). */
export const imageSizes: Record<string, [number, number]> = {
  daylight: [1536, 864],
  'daylight-mobile': [900, 506],
}
// Turns a photo key into its public URL, e.g. 'plots-entry' → '/velmurugan/plots-entry.webp'.
export const imageSrc = (key: string) => `/velmurugan/${key}.webp`
