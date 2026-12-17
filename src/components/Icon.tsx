/**
 * Icon — the site's small set of inline SVG line icons.
 *
 * Every icon is drawn on the same 24 × 24 grid and only contains the inner
 * shapes (<path>, <circle>…). The shared <svg> wrapper below supplies the size,
 * stroke style and colour, so all icons look consistent.
 *
 * Usage: <Icon name="arrow" size={16} />
 * To add an icon, add a new key to `icons`; the `IconName` type updates automatically.
 */
import type { ReactNode } from 'react'

// Map of icon name → SVG shapes. Several entries use a fragment (<>…</>) when an icon needs more than one shape.
const icons = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  left: <path d="M20 12H5m6-6-6 6 6 6" />,
  water: <path d="M12 3C10 7 5 11 5 15a7 7 0 1 0 14 0c0-4-5-8-7-12Z" />,
  power: <path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m16 8-2 6-6 2 2-6 6-2Z" />
    </>
  ),
  file: <path d="M6 2h8l4 4v16H6Zm8 0v5h4M9 13l2 2 4-4" />,
  chat: <path d="M4 16a9 9 0 1 1 4 4l-5 1 1-5ZM9 8c-2 2 2 7 5 7l2-2-3-1-1 1-2-2 1-1-2-2Z" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  play: <path d="M8 5.5v13l10.5-6.5Z" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  call: <path d="M7 3 4 4c-4 5 9 18 15 16l2-3-5-4-2 2c-3-1-5-3-6-6l2-2-3-4Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  shield: <path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6Zm-3.5 9 2.5 2.5 4.5-5" />,
  road: <path d="m7 3-4 18m14-18 4 18M12 3v4m0 3v4m0 3v4" />,
  plane: <path d="M10.5 3.5c0-1 3-1 3 0V9l7 4.5v2l-7-2V18l2 1.5V21L12 20l-3.5 1v-1.5l2-1.5v-4.5l-7 2v-2l7-4.5Z" />,
  school: <path d="m2 9 10-5 10 5-10 5Zm4 2v5c3 3 9 3 12 0v-5M22 9v6" />,
  hospital: <path d="M4 21V5h16v16M9.5 21v-4h5v4M12 8v6m-3-3h6M2 21h20" />,
  city: <path d="M3 21V9h6v12m0 0V3h8v18m0-10h4v10M2 21h20M12 7h2m-2 4h2m-2 4h2" />,
  tree: <path d="m12 2-6 8h3l-5 7h16l-5-7h3l-6-8Zm0 15v5" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
    </>
  ),
  gate: <path d="M3 21V8h18v13M3 8l9-5 9 5M8 9v12m8-12v12M3 21h18" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 19h16" />,
  pin: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
} satisfies Record<string, ReactNode>

// Union of all valid icon names ('arrow' | 'left' | …), so a typo in <Icon name="…"> is a type error.
export type IconName = keyof typeof icons

// Shared wrapper: outline style (no fill, rounded 1.5px stroke) in the current text colour,
// so an icon takes the colour of whatever text it sits in. aria-hidden because icons are decorative;
// the surrounding button/link text (or its aria-label) carries the meaning.
export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {icons[name]}
    </svg>
  )
}
