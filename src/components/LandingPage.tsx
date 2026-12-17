/**
 * LandingPage — the whole one-page website, top to bottom:
 *
 *   Top bar (RERA + city) → <SiteHeader> → Home (hero) → At a glance (facts strip)
 *   → About Project (+ plot size cards) → Project Highlights → Amenities
 *   → Location (<LocationExplorer>) → Gallery (<Gallery>) → Contact (<VisitForm>)
 *   → Footer → floating Call/WhatsApp buttons
 *
 * This is a Server Component (no 'use client'), so it renders to static HTML.
 * Only the interactive pieces (header, map, gallery, form, photos) are Client Components.
 * All text and data come from src/lib/site.ts.
 */
import type { ReactNode } from 'react'
import { Gallery } from './Gallery'
import { Icon } from './Icon'
import { LocationExplorer } from './LocationExplorer'
import { FullLogo } from './Logo'
import { Photo } from './Photo'
import { SiteHeader } from './SiteHeader'
import { VisitForm } from './VisitForm'
import { amenities, availableCount, figures, highlights, largestPlot, plots, plotSizes, project, rupees, sections, sizeLabel, smallestPlot, totalPlots } from '@/lib/site'

/* ---------- Small helpers used by several sections ---------- */

// Small uppercase label above a heading (see `.eyebrow` in globals.css). `light` = for dark backgrounds.
function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? 'text-clay-soft' : ''}`}>{children}</p>
}

// Standard section heading: eyebrow + big title on the left, optional intro text on the right (stacked on mobile).
// `id` goes on the <h2> so the <section> can reference it via aria-labelledby.
function SectionHead({ eyebrow, title, copy, id }: { eyebrow: string; title: ReactNode; copy?: ReactNode; id: string }) {
  return (
    <div className="mb-9 grid items-end gap-4 sm:mb-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-12">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className="mt-4">
          {title}
        </h2>
      </div>
      {copy && <p className="max-w-[26rem] text-[.95rem] text-muted md:justify-self-end">{copy}</p>}
    </div>
  )
}

// Contact links built from site.ts. Each is '' (falsy) until the phone / WhatsApp number is filled in,
// which makes the page show "to be added" placeholders and hide the floating buttons.
const tel = project.phone && `tel:${project.phone.replace(/\s/g, '')}` // e.g. "tel:+919876543210"
const whatsapp = project.whatsapp && `https://wa.me/${project.whatsapp.replace(/\D/g, '')}` // wa.me needs digits only

// `year` comes from app/page.tsx and is used in the footer copyright.
export function LandingPage({ year }: { year: number }) {
  return (
    <>
      {/* Accessibility: lets keyboard users jump straight past the header to the main content. */}
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Thin dark top bar: RERA number and city. */}
      <div className="bg-night text-[.78rem] text-paper/80">
        <div className="shell flex min-h-9 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5">
          <p className="flex items-center gap-2">
            <Icon name="shield" size={15} />
            RERA No. {project.rera || '[pending verification]'} · Plots selling now
          </p>
          <p className="hidden items-center gap-1.5 sm:flex">
            <Icon name="pin" size={14} /> {project.city}
          </p>
        </div>
      </div>

      <SiteHeader />

      <main id="main">
        {/* Home — hero: headline + buttons on the left, arched photo collage on the right */}
        <section id="home" aria-labelledby="hero-title" className="overflow-hidden pt-8 pb-14 sm:pt-12 lg:pb-20">
          <div className="shell">
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
              <div>
                <Eyebrow>
                  {project.name} · {project.city.split(',')[0]}
                </Eyebrow>
                <h1 id="hero-title" className="mt-5">
                  Plots selling <em>now</em>
                </h1>
                <p className="mt-6 max-w-[33rem] text-[1.1rem] text-muted">Build your forever home in a green, thoughtfully planned community.</p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href="#about" className="btn btn-clay h-12 px-6">
                    Explore the Project <Icon name="arrow" size={17} />
                  </a>
                  <a href="#video" className="btn btn-outline h-12 pr-6 pl-2">
                    <span className="grid size-8 place-items-center rounded-full bg-ink text-paper">
                      <Icon name="play" size={14} />
                    </span>
                    Watch the Video
                  </a>
                </div>
              </div>

              {/* Photo collage. Padding on the left/bottom leaves room for the overlapping badge and small photo. */}
              <div className="relative mx-auto w-full max-w-[560px] pb-10 pl-10 sm:pl-16">
                {/* Main arched photo. `preload` because it's the first thing visitors see. */}
                <div className="arch aspect-[5/5.4] w-full">
                  <Photo
                    source="daylight"
                    preload
                    sizes="(min-width: 1024px) 45vw, 90vw"
                    alt="Daytime aerial impression of open green residential plots, a winding road, and hills in the distance"
                    className="size-full object-cover object-[40%_50%]"
                  />
                </div>
                {/* Round ochre badge with the total number of plots, overlapping the top-left. */}
                <div className="absolute top-6 left-0 grid size-24 place-items-center rounded-full bg-ochre text-center text-ink shadow-lg sm:left-4 sm:size-28">
                  <span className="leading-none">
                    <span className="block font-display text-[2.1rem] sm:text-[2.5rem]">{totalPlots}</span>
                    <span className="mt-1 block text-[.68rem] font-semibold tracking-[.12em] uppercase">Plots</span>
                  </span>
                </div>
                {/* Small arched photo of the entrance, overlapping the bottom-left with a paper-coloured border. */}
                <div className="arch absolute bottom-0 left-0 w-[36%] border-[6px] border-paper shadow-xl">
                  <Photo source="plots-entry" sizes="200px" alt="Artist’s impression of the landscaped entrance" className="aspect-[3/4] w-full object-cover" />
                </div>
                <p className="absolute right-3 bottom-12 rounded-full bg-paper/85 px-2.5 py-0.5 text-[.7rem]">Artist’s impression</p>
              </div>
            </div>
          </div>
        </section>

        {/* At a glance — dark strip of key numbers (from `figures` in site.ts) */}
        <section aria-labelledby="facts-title" className="bg-night text-paper">
          <div className="shell py-9 lg:py-11">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h2 id="facts-title" className="eyebrow font-sans! text-clay-soft">
                At a glance
              </h2>
              <p className="text-xs text-paper/55">Distances are approximate</p>
            </div>
            {/* Definition list: <dt> = label, <dd> = number. `order-2` visually puts the label under the number
                while keeping dt-before-dd in the HTML for screen readers. 2 → 3 → 6 columns as the screen widens. */}
            <dl className="grid grid-cols-2 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
              {figures.map(([value, unit, label]) => (
                <div key={label} className="flex flex-col gap-1 lg:border-l lg:border-paper/15 lg:pl-6 lg:first:border-0 lg:first:pl-0">
                  <dt className="order-2 text-[.8rem] text-paper/65">{label}</dt>
                  <dd className="font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-none text-ochre">
                    {value}
                    {unit && <span className="ml-1 text-[.42em] text-paper">{unit}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* About Project — intro text + photo, then one card per plot size */}
        <section id="about" aria-labelledby="about-title" className="section">
          <div className="shell">
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <div>
                <Eyebrow>About the project</Eyebrow>
                <h2 id="about-title" className="mt-4">
                  Room to put down <em>roots.</em>
                </h2>
                <p className="mt-5 max-w-[34rem] font-display text-[clamp(1.2rem,2vw,1.5rem)] leading-relaxed">
                  A layout of {totalPlots} open residential plots in Sembakkam, Tamil Nadu, with room to create a home of your own. {availableCount} plots are still available.
                </p>
                <p className="mt-4 text-muted">
                  Plot sizes from {sizeLabel(smallestPlot)} to {sizeLabel(largestPlot)}
                </p>
                <a className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-clay-ink underline underline-offset-4" href="#plots">
                  See available plots and prices <Icon name="arrow" size={17} />
                </a>
              </div>
              <figure>
                <div className="arch aspect-[4/3.6]">
                  <Photo source="plots-avenue" alt="Artist’s impression of a leafy, paved avenue beside open residential plots" className="size-full object-cover" />
                </div>
                <figcaption className="mt-3 text-sm text-muted">Avenue planting · Artist’s impression</figcaption>
              </figure>
            </div>

            {/* Plot size cards (from `plotSizes`), each showing how many plots in that size band are available. */}
            <ul className="mt-14 grid gap-5 md:grid-cols-3">
              {plotSizes.map(t => (
                <li key={t.name} className="rounded-[28px] border border-line bg-card p-3 pb-6">
                  <div className="arch aspect-[4/2.8]">
                    <Photo source={t.image} sizes="(min-width: 768px) 32vw, 92vw" alt="" className="size-full object-cover" />
                  </div>
                  <div className="px-3 pt-5 text-center">
                    <p className="text-[.7rem] font-semibold tracking-[.16em] text-clay-ink uppercase">{t.range}</p>
                    <h3 className="mt-2">{t.name}</h3>
                    <p className="mx-auto mt-2 max-w-[22rem] text-sm text-muted">{t.copy}</p>
                    <p className="mt-3 text-sm font-medium">{t.available ? `${t.available} available` : 'All sold'}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Available Plots — price list table (from `plots` in site.ts). Scrolls sideways on small screens. */}
        <section id="plots" aria-labelledby="plots-title" className="section bg-sand">
          <div className="shell">
            <SectionHead
              id="plots-title"
              eyebrow="Available plots"
              title={
                <>
                  Plots and <em>prices.</em>
                </>
              }
              copy={`${availableCount} of ${totalPlots} plots are available. Prices are per the current price list and may change; please confirm before booking.`}
            />
            {/* Phones and tablets: one card per plot (1 column, 2 from sm). Laptops and up: the table below. */}
            <ul className="grid gap-3 sm:grid-cols-2 lg:hidden">
              {plots.map(p => (
                <li key={p.number} className={`rounded-2xl border border-line bg-card p-4 ${p.status === 'Sold' ? 'opacity-70' : ''}`}>
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-display text-2xl leading-none">
                      Plot {p.number}
                      {p.corner && <span className="ml-2 rounded-full bg-sage px-2 py-0.5 align-middle font-sans text-[.7rem] font-semibold text-ink">Corner</span>}
                    </p>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${p.status === 'Available' ? 'bg-clay text-white' : 'bg-line text-muted'}`}>{p.status}</span>
                  </div>
                  <p className="mt-3 text-xl font-semibold">{rupees(p.price)}</p>
                  <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-line pt-3 text-sm">
                    {[
                      ['Size', `${p.dims} ft`],
                      ['Area', sizeLabel(p.size)],
                      ['Rate', `${rupees(p.rate)} / sq.ft.`],
                      ['Facing', p.facing],
                      ['Road', p.road],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-[.7rem] tracking-[.12em] text-muted uppercase">{label}</dt>
                        <dd className="font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
            <div className="hidden overflow-x-auto rounded-2xl border border-line bg-card lg:block">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Plot price list</caption>
                <thead className="border-b border-line text-[.72rem] tracking-[.12em] text-muted uppercase">
                  <tr>
                    {['Plot no.', 'Size (ft)', 'Area', 'Rate / sq.ft.', 'Facing', 'Road', 'Total price', 'Status'].map(h => (
                      <th key={h} scope="col" className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {plots.map(p => (
                    <tr key={p.number} className={p.status === 'Sold' ? 'text-muted' : ''}>
                      <th scope="row" className="px-4 py-3 font-display text-lg font-normal">
                        {p.number}
                        {p.corner && <span className="ml-2 rounded-full bg-sage px-2 py-0.5 font-sans text-[.7rem] font-semibold text-ink">Corner</span>}
                      </th>
                      <td className="px-4 py-3">{p.dims}</td>
                      <td className="px-4 py-3">{sizeLabel(p.size)}</td>
                      <td className="px-4 py-3">{rupees(p.rate)}</td>
                      <td className="px-4 py-3">{p.facing}</td>
                      <td className="px-4 py-3">{p.road}</td>
                      <td className="px-4 py-3 font-semibold">{rupees(p.price)}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${p.status === 'Available' ? 'bg-clay text-white' : 'bg-line text-muted'}`}>{p.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <a href="#contact" className="btn btn-clay mt-6 h-12 px-6">
              Enquire about a plot <Icon name="arrow" size={17} />
            </a>
          </div>
        </section>

        {/* Project Highlights — a photo on the left, grid of feature cards (from `highlights`) on the right */}
        <section id="highlights" aria-labelledby="highlights-title" className="section bg-sand">
          <div className="shell">
            <SectionHead
              id="highlights-title"
              eyebrow="Project highlights"
              title={
                <>
                  The details that <em>matter.</em>
                </>
              }
              copy="A look at the proposed infrastructure and features. Final specifications are subject to verification."
            />
            <div className="grid gap-4 lg:grid-cols-[.9fr_1.6fr]">
              <figure className="bento-photo min-h-[320px]">
                <Photo source="plots-entry" sizes="(min-width: 1024px) 35vw, 100vw" alt={`Artist’s impression of the landscaped entrance to ${project.name}`} className="size-full object-cover" />
                <figcaption className="bento-caption">
                  <strong className="font-display text-lg font-normal">The landscaped arrival</strong>
                  <span className="block text-sm text-muted">Artist’s impression</span>
                </figcaption>
              </figure>
              {/* Card 0 is clay-coloured and card 3 is sage green for visual variety; the rest are plain cards. */}
              <ul className="grid gap-3 sm:grid-cols-2">
                {highlights.map(([icon, label, description], i) => (
                  <li key={label} className={`flex gap-4 rounded-[20px] p-5 ${i === 0 ? 'bg-clay text-white' : i === 3 ? 'bg-sage' : 'bg-card'}`}>
                    <span className={`grid size-11 shrink-0 place-items-center rounded-full ${i === 0 ? 'bg-white/15' : 'bg-paper text-clay-ink'}`}>
                      <Icon name={icon} size={21} />
                    </span>
                    <div>
                      <h3 className="text-[1.2rem] leading-snug">{label}</h3>
                      <p className={`mt-1 text-sm ${i === 0 ? 'text-white/85' : 'text-muted'}`}>{description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Amenities — "bento" grid of photo tiles plus two coloured text tiles */}
        <section id="amenities" aria-labelledby="amenities-title" className="section">
          <div className="shell">
            <SectionHead
              id="amenities-title"
              eyebrow="Amenities"
              title={
                <>
                  More reasons to be <em>outdoors.</em>
                </>
              }
              copy="Concept imagery of the proposed amenities."
            />
            {/* On desktop: 4 columns × 3 rows. Tile 0 is a big 2×2 tile, tile 4 is 2 columns wide.
                `grid-flow-row-dense` lets smaller tiles fill any gaps left by the big ones. */}
            <div className="grid grid-flow-row-dense gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[230px_230px_230px]">
              {amenities.map(([name, key], i) => (
                <figure key={name} className={`bento-photo min-h-[230px] ${i === 0 ? 'sm:col-span-2 lg:row-span-2' : i === 4 ? 'sm:col-span-2' : ''}`}>
                  <Photo source={key} sizes={i === 0 || i === 4 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'} alt={`Artist’s impression of the ${name.toLowerCase()}`} className="size-full object-cover" />
                  <figcaption className="bento-caption font-display text-lg">{name}</figcaption>
                </figure>
              ))}
              {/* Text tile pinned to column 4, row 2 on desktop. */}
              <div className="flex min-h-[230px] flex-col justify-between rounded-[22px] bg-clay p-6 text-white lg:col-start-4 lg:row-start-2">
                <Icon name="gate" size={30} />
                <div>
                  <h3 className="text-[1.6rem]">CCTV security</h3>
                  <p className="mt-1 text-sm text-white/85">Proposed at the gated entrance.</p>
                </div>
              </div>
              {/* Call-to-action tile linking to the contact form, pinned to columns 3–4, row 3 on desktop. */}
              <a href="#contact" className="group flex min-h-[230px] flex-col justify-between rounded-[22px] bg-sage p-6 sm:col-span-2 lg:col-start-3 lg:row-start-3">
                <Icon name="tree" size={30} className="text-clay-ink" />
                <div>
                  <h3 className="text-[1.6rem]">See it in person</h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-clay-ink">
                    Book a site visit <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* Location — heading + the interactive places list / map (LocationExplorer.tsx) */}
        <section id="location" aria-labelledby="location-title" className="section bg-sand">
          <div className="shell">
            <SectionHead
              id="location-title"
              eyebrow="Location & connectivity"
              title={
                <>
                  Connected to the <em>city.</em>
                </>
              }
              copy={
                <>
                  <span className="block font-semibold text-ink">{project.city}</span>
                  300 m from Sembakkam and 7 km from the Murugan Temple.
                </>
              }
            />
            <LocationExplorer />
          </div>
        </section>

        {/* Gallery — photo grid with a lightbox (Gallery.tsx) */}
        <section id="gallery" aria-labelledby="gallery-title" className="section">
          <div className="shell">
            <SectionHead
              id="gallery-title"
              eyebrow="Gallery"
              title={
                <>
                  A closer <em>look.</em>
                </>
              }
              copy="Watch the site video, then browse artist’s impressions of the grounds. Select a photo to enlarge it."
            />
            {/* Site video (YouTube, privacy-enhanced embed). `scroll-mt` keeps it clear of the sticky header when linked to. */}
            <figure id="video" className="mb-6 scroll-mt-28 overflow-hidden rounded-[22px] bg-night shadow-xl">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${project.video.id}?rel=0`}
                title={project.video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="block aspect-video w-full border-0"
              />
            </figure>
            <Gallery />
          </div>
        </section>

        {/* Contact — contact details on the left, booking form on the right, over a darkened background photo */}
        <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-night text-paper">
          {/* Background layers: the photo (-z-20) with a dark left-to-right gradient over it (-z-10) so the text stays readable.
              `isolate` on the section keeps these negative z-indexes inside the section. */}
          <Photo source="daylight" sizes="100vw" alt="" className="absolute inset-0 -z-20 size-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#1f231ce6_0%,#1f231cb3_50%,#1f231c66_100%)]" />
          <div className="shell grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_460px] lg:py-24">
            <div>
              <Eyebrow light>Contact us</Eyebrow>
              <h2 id="contact-title" className="mt-4">
                Visit the land, <em className="text-clay-soft!">in person.</em>
              </h2>
              <p className="mt-5 max-w-[30rem] text-paper/80">Ask about a particular plot or book a site visit.</p>
              <p className="mt-7 flex gap-2">
                <Icon name="pin" />
                {project.city}
              </p>
              <p className="mt-1 pl-7 text-sm text-paper/65">{project.address || 'Exact address to be confirmed.'}</p>
              {/* Call / WhatsApp buttons. Until the number is set in site.ts, a dimmed "to be added" placeholder shows instead. */}
              <div className="mt-5 flex flex-wrap gap-3">
                {tel ? (
                  <a href={tel} className="btn btn-outline-light">
                    <Icon name="call" size={18} /> {project.phone}
                  </a>
                ) : (
                  <span className="btn btn-outline-light opacity-60">
                    <Icon name="call" size={18} /> Phone to be added
                  </span>
                )}
                {whatsapp ? (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                    <Icon name="chat" size={18} /> WhatsApp
                  </a>
                ) : (
                  <span className="btn btn-outline-light opacity-60">
                    <Icon name="chat" size={18} /> WhatsApp to be added
                  </span>
                )}
              </div>
            </div>
            {/* Booking form card (VisitForm.tsx) */}
            <div className="rounded-[22px] bg-card p-6 text-ink shadow-2xl sm:p-7">
              <VisitForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer — three columns: logo, quick links, social links; then a bottom legal row */}
      <footer className="bg-night text-paper/80">
        <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.6fr_1fr]">
          <div className="text-paper">
            <FullLogo />
            <p className="mt-4 text-sm text-paper/65">
              {project.name} · {project.city}
            </p>
          </div>
          <div>
            <p className="footer-title">Quick links</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
              {/* All sections except "Home" (slice(1) skips the first entry). */}
              {sections.slice(1).map(([id, label]) => (
                <li key={id}>
                  <a className="footer-link" href={`#${id}`}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-title">Follow us</p>
            <ul className="mt-3 grid gap-1 text-sm">
              {/* Social links; a network with no URL yet shows "coming soon" instead of a link. */}
              {Object.entries(project.socials).map(([name, href]) => (
                <li key={name}>
                  {href ? (
                    <a className="footer-link" href={href} target="_blank" rel="noopener noreferrer">
                      {name}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-9 items-center text-paper/50">{name} · coming soon</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Bottom row: RERA number, disclaimer, copyright year */}
        <div className="border-t border-paper/10">
          <div className="shell flex flex-wrap justify-between gap-3 py-5 text-xs text-paper/55">
            <p>RERA No. {project.rera || '[pending verification]'}</p>
            <p>Images are artist’s impressions. Prices are subject to change.</p>
            <p>
              © {year} {project.developer}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Call / WhatsApp buttons in the bottom-right corner, only rendered once a number is configured. */}
      {(tel || whatsapp) && (
        <aside className="fixed right-3 bottom-3 z-20 grid gap-2" aria-label="Quick contact">
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-12 place-items-center rounded-full bg-clay text-white shadow-lg">
              <Icon name="chat" />
            </a>
          )}
          {tel && (
            <a href={tel} aria-label="Call" className="grid size-12 place-items-center rounded-full bg-ink text-paper shadow-lg">
              <Icon name="call" />
            </a>
          )}
        </aside>
      )}
    </>
  )
}
