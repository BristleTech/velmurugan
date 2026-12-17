/**
 * Sticky site header: logo, section navigation, "Book a Site Visit" button,
 * and a hamburger menu on smaller screens.
 *
 * Behaviour:
 *  - "Raised": once you scroll down a little, a border + shadow appear under the header.
 *  - Scroll-spy: the nav link for the section currently on screen gets aria-current
 *    (which can be styled as the "active" link).
 *  - Mobile menu: below the `xl` breakpoint the nav is hidden behind a toggle button;
 *    it drops down as a 2-column grid. Escape closes it and returns focus to the button.
 */
'use client'

import { useEffect, useState } from 'react'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { sections } from '@/lib/site'

export function SiteHeader() {
  const [open, setOpen] = useState(false) // mobile menu open?
  const [raised, setRaised] = useState(false) // page scrolled past the top?
  const [active, setActive] = useState('home') // id of the section currently in view

  // Raised header and scroll-spy for the current section
  useEffect(() => {
    function update() {
      setRaised(window.scrollY > 40)
      // Of all sections whose top edge has scrolled to within 140px of the viewport top,
      // pick the one closest to that line (the largest `top`) — that's the current section.
      const current = sections
        .map(([id]) => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top ?? Infinity }))
        .filter(s => s.top <= 140)
        .sort((a, b) => b.top - a.top)[0]
      setActive(current?.id ?? 'home')
    }
    update() // run once on mount so the state is right even before the first scroll
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    // Border/shadow are shown when scrolled or when the mobile menu is open.
    <header className={`sticky top-0 z-30 border-b bg-paper/95 backdrop-blur transition-[border-color,box-shadow] ${raised || open ? 'border-line shadow-[0_6px_20px_-14px_#24271f55]' : 'border-transparent'}`}>
      <div className="shell flex min-h-[72px] items-center justify-between gap-4 sm:min-h-[84px]">
        <Logo />
        {/* Navigation. Mobile: absolutely positioned dropdown under the header, shown only when `open`.
            xl and up: always visible inline row (the xl: classes override the mobile ones). */}
        <nav
          id="primary-nav"
          aria-label="Primary"
          className={`${open ? 'grid' : 'hidden'} absolute inset-x-0 top-full grid-cols-2 gap-x-4 border-b border-line bg-paper px-5 py-3 xl:static xl:flex xl:items-center xl:gap-5 xl:border-0 xl:bg-transparent xl:p-0`}
          onKeyDown={e => {
            if (e.key === 'Escape') {
              setOpen(false)
              document.getElementById('menu-button')?.focus()
            }
          }}
        >
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)} // close the mobile menu after jumping to a section
              className="nav-link whitespace-nowrap"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {/* Call-to-action button, hidden on the smallest screens to save space. */}
          <a href="#contact" className="btn btn-clay hidden whitespace-nowrap sm:inline-flex">
            Book a Site Visit
          </a>
          {/* Hamburger / close toggle, only shown below xl. aria-expanded + aria-controls link it to the nav. */}
          <button
            id="menu-button"
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line xl:hidden"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}
