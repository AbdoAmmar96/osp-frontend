import React from 'react'

export default function PartnerLogos({ title, logos }) {
  /* Duplicate logos so the marquee can loop seamlessly (translateX(-50%)
     lands exactly on the start of the second copy). */
  const track = [...logos, ...logos]

  return (
    <section className="container-page py-12 md:py-16">
      {title && (
        <h3 className="font-kufi text-center text-osp-ink/80 text-lg md:text-xl mb-10 leading-loose">
          {title}
        </h3>
      )}

      <div className="marquee-mask">
        <div className="marquee-track">
          {track.map((l, i) => (
            <div
              key={i}
              className="flex items-center justify-center shrink-0 w-44 md:w-56 h-20 md:h-24 px-6"
            >
              <img
                src={l.src}
                alt={l.alt}
                className="max-h-full max-w-full w-auto h-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
