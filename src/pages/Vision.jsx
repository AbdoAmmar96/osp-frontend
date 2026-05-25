import React from 'react'
import { FiTag, FiZap, FiUsers } from 'react-icons/fi'
import { VISION } from '../data/content'
import PageHero from '../components/ui/PageHero'
import SectionTitle from '../components/ui/SectionTitle'

const PillarIcon = ({ id }) => {
  const cls = 'text-osp-lime-500 text-2xl'
  if (id === 1) return <FiTag   className={cls} />
  if (id === 2) return <FiZap   className={cls} />
  return            <FiUsers className={cls} />
}

export default function Vision() {
  return (
    <>
      <PageHero title={VISION.hero.title} bg="/images/hero-riyadh.png" />

      {/* Video section (same as About page hero) */}
      <section className="relative h-[70vh] md:h-[80vh] min-h-[520px] overflow-hidden">
        <video
          src="/Video/intro-osp.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      </section>

      {/* Pillars */}
      <section className="container-page py-12 md:py-16">
        <SectionTitle className="mb-16">{VISION.pillars.title}</SectionTitle>

        <div className="space-y-16">
          {VISION.pillars.items.map((p) => (
            <article key={p.id} className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
              {/* Text — RIGHT in RTL (first column) */}
              <div className="text-end relative pe-6 border-e-2 border-osp-lime-300/50 order-2 md:order-1">
                <div className="flex items-center justify-start gap-3 mb-3">
                  <h3 className="font-kufi font-bold text-2xl md:text-3xl text-osp-green-800">{p.title}</h3>
                  <PillarIcon id={p.id} />
                </div>
                <div className="text-osp-ink/80 leading-loose text-sm md:text-base whitespace-pre-line">
                  {p.body}
                </div>
              </div>

              {/* Image — LEFT in RTL (second column) */}
              <img src={p.img} alt="" className="rounded-2xl w-full object-cover h-72 md:h-96 order-1 md:order-2" />
            </article>
          ))}
        </div>
      </section>

      {/* Roadmap */}
      <section className="container-page py-12 md:py-16 grid md:grid-cols-2 gap-10 items-start">
        <div className="text-end">
          <h3 className="font-kufi font-bold text-3xl md:text-4xl text-osp-green-800 mb-5">
            {VISION.roadmapTitle}
          </h3>
          <p className="text-osp-ink/80 leading-loose text-sm md:text-base">{VISION.roadmapIntro}</p>
        </div>
        <img
          src="/images/roadmap-bg.png"
          alt="خارطة الطريق"
          className="rounded-2xl w-full object-cover h-72 md:h-96"
        />
      </section>

      {/* Foundations + KPIs */}
      <section className="container-page py-12 md:py-16 grid md:grid-cols-2 gap-10">
        <div className="card p-7 text-end">
          <h4 className="font-kufi font-bold text-2xl text-osp-green-800 mb-4">{VISION.foundations.title}</h4>
          <p className="text-osp-ink/75 leading-loose text-sm md:text-base">{VISION.foundations.body}</p>
        </div>
        <div className="card p-7 text-end">
          <h4 className="font-kufi font-bold text-2xl text-osp-green-800 mb-4">{VISION.kpis.title}</h4>
          <p className="text-osp-ink/75 leading-loose text-sm md:text-base">{VISION.kpis.body}</p>
        </div>
      </section>

      {/* Identity pattern strip */}
      <section className="container-page py-10">
        <img src="/images/pattern.png" alt="نمط الهوية" className="rounded-2xl w-full object-cover h-36 md:h-48" />
      </section>
    </>
  )
}
