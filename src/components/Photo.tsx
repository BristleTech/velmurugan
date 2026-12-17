/**
 * Photo — a thin wrapper around Next.js <Image> used for every picture on the site.
 *
 * Why a wrapper?
 *  - Callers pass a short key (e.g. "plots-entry") instead of a full path; the
 *    path and pixel dimensions are looked up from src/lib/site.ts.
 *  - If an image fails to load, it shows a neutral "Image unavailable" box
 *    instead of a broken-image icon.
 *
 * It's a Client Component ('use client') because it keeps state for the error fallback.
 */
'use client'

import Image from 'next/image'
import { useState } from 'react'
import { imageSizes, imageSrc } from '@/lib/site'

export function Photo({
  source,
  alt,
  className = '',
  sizes = '(min-width: 768px) 50vw, 100vw',
  preload = false,
}: {
  /** Image key, i.e. the file name in /public/velmurugan without ".webp". */
  source: string
  /** Alt text. Pass "" for purely decorative images. */
  alt: string
  className?: string
  /** Tells the browser how wide the image will display, so it can pick the right resized file. */
  sizes?: string
  /** Set true for above-the-fold images (e.g. the hero) so they load first. */
  preload?: boolean
}) {
  // Remembers which source failed. Storing the key (not a boolean) means that if the
  // `source` prop changes to a different image, the fallback is dropped automatically.
  const [failed, setFailed] = useState('')
  if (failed === source)
    return (
      <div role="img" aria-label={alt} className={`grid place-items-center bg-sand text-sm text-muted ${className}`}>
        Image unavailable
      </div>
    )
  // Use the known intrinsic size if listed, otherwise assume the default 506 × 506 square.
  const [width, height] = imageSizes[source] ?? [506, 506]
  return (
    <Image
      className={className}
      src={imageSrc(source)}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      onError={() => setFailed(source)}
    />
  )
}
