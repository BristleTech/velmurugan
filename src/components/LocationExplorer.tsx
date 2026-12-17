/**
 * Location section widget: a list of nearby places with their distance from the
 * site on the left, and an embedded Google Map of the exact site pin on the right.
 *
 * Places and distances come from `places` / `times` in src/lib/site.ts, and the
 * pin from `project.coords`.
 */
import { Icon } from './Icon'
import { places, project, times } from '@/lib/site'

const { lat, lng } = project.coords
// Google Maps link to the exact pin, and a key-free embeddable version of the same view.
const mapLink = `https://www.google.com/maps?q=${lat},${lng}&z=17`
const mapEmbed = `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`

export function LocationExplorer() {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
      {/* ---- Left: nearby places with distances ---- */}
      <ul className="divide-y divide-line border-y border-line">
        {places.map((place, i) => (
          <li key={place.name} className="grid min-h-[60px] grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3 px-1">
            <span className="grid size-10 place-items-center rounded-full bg-sand text-clay-ink">
              <Icon name={place.icon} size={19} />
            </span>
            <span className="font-medium">{place.name}</span>
            <span className="font-display text-lg text-muted">
              {times[i][1]} {times[i][2]}
            </span>
          </li>
        ))}
      </ul>

      {/* ---- Right: live map of the site ---- */}
      <figure className="overflow-hidden rounded-2xl border border-line bg-card">
        <iframe
          title={`Map showing the location of ${project.name}, ${project.city}`}
          src={mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block aspect-[4/3] w-full border-0 sm:aspect-[400/260]"
        />
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2 text-sm text-muted">
          <span>{project.address}</span>
          <a className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-clay-ink underline underline-offset-4" href={mapLink} target="_blank" rel="noreferrer">
            Open in Google Maps <Icon name="arrow" size={16} />
          </a>
        </figcaption>
      </figure>
    </div>
  )
}
