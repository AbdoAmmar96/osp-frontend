import React from 'react'

/**
 * PartnerLogos — horizontal infinite marquee.
 *
 * Logos scroll continuously from right to left (visually). The track holds
 * two copies of the (possibly multiplied) list so the loop is seamless and
 * the visible area is never empty between cycles.
 *
 * Marquee animation + mask styles live in src/index.css under
 * `.marquee-track` / `.marquee-mask`.
 */
export default function PartnerLogos({ title, logos }) {
  /* Pad to ~10 items per pass so even wide viewports stay full,
     then double for the seamless -50% wrap. */
  const REPEATS = Math.max(2, Math.ceil(10 / Math.max(logos.length, 1)))
  const onePass = Array.from({ length: REPEATS }, () => logos).flat()
  const loop = [...onePass, ...onePass]

  return (
    <section className="container-page py-12 md:py-16">
      {title && (
        <h3 className="font-kufi text-center text-osp-ink/80 text-lg md:text-xl mb-10 leading-loose">
          {title}
        </h3>
      )}

      <div className="marquee-mask">
        <div className="marquee-track gap-12 md:gap-20 items-center">
          {loop.map((l, i) => (
            <div
              key={i}
              className="shrink-0 flex items-center justify-center h-16 md:h-20 px-4"
              aria-hidden={i >= onePass.length ? 'true' : undefined}
            >
              <img
                src={l.src}
                alt={l.alt}
                className="max-h-full w-auto object-contain"
                draggable="false"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
