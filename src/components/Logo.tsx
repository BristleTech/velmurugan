/**
 * Brand logo for the header: the complete Shri Gurukeshav Projects logo, exactly as
 * supplied, with its light background removed (public/brand/logo-clear.webp, 450 × 320).
 * The whole thing is a link to the top of the page by default. The footer shows the
 * same artwork on its own light tile (see FullLogo below).
 */
import Image from 'next/image'
import { project } from '@/lib/site'

export function Logo({ href = '#home' }: { href?: string }) {
  return (
    <a className="inline-flex shrink-0 items-center py-1" href={href}>
      <Image
        src="/brand/logo-clear.webp"
        alt={`${project.developer}, home`}
        width={450}
        height={320}
        priority
        sizes="120px"
        className="h-[60px] w-auto sm:h-[72px]"
      />
    </a>
  )
}

/** The complete logo artwork (public/brand/logo.webp, 1200 × 854) on its own light tile. */
export function FullLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`w-fit rounded-2xl bg-[#f7f7f7] p-3 ${className}`}>
      <Image src="/brand/logo.webp" alt={`${project.developer} — A foundation for generations`} width={1200} height={854} sizes="220px" className="h-auto w-[200px]" />
    </div>
  )
}
