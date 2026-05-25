import React from 'react'

export default function PartnerLogos({ title, logos }) {
  return (
    <section className="container-page py-12 md:py-16">
      {title && (
        <h3 className="font-kufi text-center text-osp-ink/80 text-lg md:text-xl mb-10 leading-loose">
          {title}
        </h3>
      )}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 items-center">
        {logos.map((l, i) => (
          <div key={i} className="flex items-center justify-center">
            <img
              src={l.src}
              alt={l.alt}
              className="max-h-16 md:max-h-20 w-auto opacity-90 hover:opacity-100 grayscale hover:grayscale-0
                         transition-all"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
