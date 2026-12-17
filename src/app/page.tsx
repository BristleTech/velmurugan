/**
 * Home route ("/").
 *
 * The page itself is a single-page landing site; all of its markup lives in
 * <LandingPage />. This file only supplies the data that must be computed on the
 * server — currently just the year shown in the footer copyright.
 */
import { cacheLife } from 'next/cache'
import { LandingPage } from '@/components/LandingPage'

/**
 * Read the current year at prerender time; refreshed daily.
 *
 * - `'use cache'` tells Next.js (Cache Components, enabled in next.config.ts) to cache this function's result,
 *   so the page can still be statically prerendered even though it reads the current date.
 * - `cacheLife('days')` makes the cached value expire roughly once a day, so the year rolls over on 1 January.
 */
async function getYear() {
  'use cache'
  cacheLife('days')
  return new Date().getFullYear()
}

// Server Component: awaits the cached year and passes it down to the landing page.
export default async function Home() {
  return <LandingPage year={await getYear()} />
}
