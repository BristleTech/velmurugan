/**
 * Gallery section: a grid of photo tiles. Clicking a tile opens a modal "lightbox"
 * showing the larger image, with previous/next buttons (arrow keys work too).
 *
 * The lightbox uses the native <dialog> element, which gives us focus trapping,
 * the dark backdrop, and Escape-to-close for free.
 */
'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'
import { Photo } from './Photo'
import { gallery } from '@/lib/site'

/** Photo grid; each tile opens a modal lightbox with previous/next (buttons or arrow keys). */
export function Gallery() {
  // Index of the photo shown in the lightbox; `undefined` means the lightbox is closed.
  const [index, setIndex] = useState<number>()
  // The <dialog> DOM element, so we can call showModal()/close() on it.
  const dialog = useRef<HTMLDialogElement>(null)
  // The tile that opened the lightbox — focus is returned to it on close (accessibility).
  const opener = useRef<HTMLElement | null>(null)
  const open = index !== undefined

  // Runs whenever the lightbox opens or closes.
  useEffect(() => {
    if (!open) return
    const node = dialog.current
    node?.showModal()
    // Stop the page behind the modal from scrolling, remembering the previous value.
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // Cleanup (runs on close): close the dialog, restore scrolling, and put focus back on the tile.
    return () => {
      node?.close()
      document.body.style.overflow = overflow
      opener.current?.focus()
    }
  }, [open])

  // Move forward (+1) or back (-1) through the photos, wrapping around at either end.
  const shift = (delta: number) => setIndex(i => ((i ?? 0) + delta + gallery.length) % gallery.length)

  return (
    <>
      {/* Tile grid. On large screens: first photo is a tall tile on the left, the rest fill a 2-column area. */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.25fr_.6fr_.6fr] lg:grid-rows-[220px_220px]">
        {gallery.map(([name, key], i) => (
          <button
            key={key}
            type="button"
            aria-label={`Open photo: ${name}`}
            onClick={e => {
              opener.current = e.currentTarget
              setIndex(i)
            }}
            // Tile 0 is the large feature tile; tile 3 spans the full width on tablet / the 2 right columns on desktop.
            className={`group relative min-h-[200px] overflow-hidden rounded-[20px] bg-sand text-left ${i === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-2' : i === 3 ? 'sm:col-span-2' : ''}`}
          >
            {/* alt="" because the button's aria-label already describes the photo. Image zooms slightly on hover. */}
            <Photo
              source={key}
              sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 30vw, 50vw'}
              alt=""
              className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Caption pill in the bottom-left corner of the tile. */}
            <span className="absolute bottom-3 left-3 rounded-full bg-paper/90 px-3 py-1 text-xs font-medium">{name}</span>
          </button>
        ))}
      </div>

      {/* Lightbox. Always in the DOM (closed by default); opened via showModal() in the effect above. */}
      <dialog
        ref={dialog}
        aria-labelledby="gallery-dialog-title"
        className="fixed inset-0 m-auto max-h-[calc(100dvh-28px)] w-[min(100%-28px,1030px)] overflow-auto rounded-2xl bg-card p-0 text-ink backdrop:bg-night/80"
        // Escape key: let React state close it (instead of the browser), so the effect cleanup runs.
        onCancel={e => {
          e.preventDefault()
          setIndex(undefined)
        }}
        // Clicking the dark backdrop (the dialog element itself, not its content) closes it.
        onClick={e => {
          if (e.target === e.currentTarget) setIndex(undefined)
        }}
        // Left/right arrow keys switch photos.
        onKeyDown={e => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault()
            shift(e.key === 'ArrowRight' ? 1 : -1)
          }
        }}
      >
        {open && (
          <div className="p-4 sm:p-6">
            {/* Header row: photo title + close button. */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 id="gallery-dialog-title">{gallery[index][0]}</h3>
              <button type="button" className="grid size-11 place-items-center rounded-full border border-line" aria-label="Close" onClick={() => setIndex(undefined)}>
                <Icon name="close" />
              </button>
            </div>
            {/* The enlarged photo, scaled to fit (object-contain) within 65% of the viewport height. */}
            <Photo source={gallery[index][1]} alt={`Artist’s impression: ${gallery[index][0]}`} sizes="(min-width: 1030px) 1030px, 100vw" className="max-h-[65dvh] w-full rounded-xl object-contain" />
            {/* Footer: previous / "2 / 4" counter / next. aria-live announces the counter change to screen readers. */}
            <div className="mt-4 flex items-center justify-center gap-4">
              <button type="button" className="grid size-11 place-items-center rounded-full border border-line" aria-label="Previous image" onClick={() => shift(-1)}>
                <Icon name="left" />
              </button>
              <span aria-live="polite" className="text-sm tabular-nums">
                {index + 1} / {gallery.length}
              </span>
              <button type="button" className="grid size-11 place-items-center rounded-full border border-line" aria-label="Next image" onClick={() => shift(1)}>
                <Icon name="arrow" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
