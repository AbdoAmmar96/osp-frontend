import React from 'react'
import { FiTag, FiZap, FiUsers } from 'react-icons/fi'
import { VISION } from '../data/content'
import PageHero from '../components/ui/PageHero'
import SectionTitle from '../components/ui/SectionTitle'

const PillarIcon = ({ id }) => {
  const cls = 'text-osp-lime-500 text-2xl shrink-0'
  if (id === 1) return <FiTag   className={cls} />
  if (id === 2) return <FiZap   className={cls} />
  return            <FiUsers className={cls} />
}

export default function Vision() {
  return (
    <>
      <PageHero title={VISION.hero.title} bg="/images/hero-riyadh.png" />

      {/* Intro video — appears as the green wave under the hero */}
      <section className="relative h-[55vh] md:h-[65vh] min-h-[420px] overflow-hidden bg-white">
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
        <SectionTitle align="center" className="mb-16">{VISION.pillars.title}</SectionTitle>

        <div className="space-y-16">
          {VISION.pillars.items.map((p, i) => {
            const imageOnRight = i % 2 === 1
            return (
              <article key={p.id} className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
                {imageOnRight ? (
                  <>
                    {/* Image RIGHT (first column in RTL) */}
                    <img src={p.img} alt="" className="rounded-2xl w-full object-cover h-72 md:h-96" />

                    {/* Text LEFT (second column in RTL) — text stays right-aligned;
                        accent border on the RIGHT side (facing the image). */}
                    <div className="text-right relative ps-6 border-s-2 border-osp-lime-300/50">
                      <div className="flex items-center justify-start gap-3 mb-3">
                        <h3 className="font-kufi font-bold text-2xl md:text-3xl text-osp-green-800">{p.title}</h3>
                        <PillarIcon id={p.id} />
                      </div>
                      <div className="text-osp-ink/80 leading-loose text-sm md:text-base whitespace-pre-line">
                        {p.body}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Text RIGHT (first column in RTL) — on mobile, show AFTER image */}
                    <div className="text-right relative pe-6 border-e-2 border-osp-lime-300/50 order-2 md:order-1">
                      <div className="flex items-center justify-start gap-3 mb-3">
                        <h3 className="font-kufi font-bold text-2xl md:text-3xl text-osp-green-800">{p.title}</h3>
                        <PillarIcon id={p.id} />
                      </div>
                      <div className="text-osp-ink/80 leading-loose text-sm md:text-base whitespace-pre-line">
                        {p.body}
                      </div>
                    </div>

                    {/* Image LEFT (second column in RTL) — on mobile, show FIRST */}
                    <img src={p.img} alt="" className="rounded-2xl w-full object-cover h-72 md:h-96 order-1 md:order-2" />
                  </>
                )}
              </article>
            )
          })}
        </div>
      </section>

      {/* "رؤية راسخة المستقبل" full-width banner */}
      <section
        className="relative text-white py-20 md:py-32 my-10"
        style={{
          backgroundImage: `url(${VISION.banner.img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container-page text-right">
          <h2 className="font-kufi font-bold text-4xl md:text-6xl lg:text-7xl leading-tight mb-5 whitespace-pre-line">
            {VISION.banner.title}
          </h2>
          <p className="text-white/85 max-w-2xl leading-loose text-sm md:text-base mb-8">
            {VISION.banner.body}
          </p>
          <button className="btn-lime">{VISION.banner.cta}</button>
        </div>
      </section>

      {/* Roadmap intro + Foundations (2 cards row) */}
      <section className="container-page py-12 md:py-16 grid md:grid-cols-2 gap-6">
        {/* Foundations card — RIGHT column in RTL */}
        <div className="card p-7 text-right bg-osp-cream/40">
          <h4 className="font-kufi font-bold text-2xl text-osp-green-800 mb-4">{VISION.foundations.title}</h4>
          <p className="text-osp-ink/75 leading-loose text-sm md:text-base">{VISION.foundations.body}</p>
        </div>

        {/* Roadmap card — LEFT column in RTL */}
        <div className="card p-7 text-right bg-osp-cream/40">
          <h4 className="font-kufi font-bold text-2xl text-osp-green-800 mb-4">{VISION.roadmapTitle}</h4>
          <p className="text-osp-ink/75 leading-loose text-sm md:text-base">{VISION.roadmapIntro}</p>
        </div>
      </section>

      {/* KPIs card + decorative pattern image */}
      <section className="container-page pb-16 grid md:grid-cols-2 gap-6 items-stretch">
        {/* KPIs card — RIGHT column in RTL; on mobile show AFTER image */}
        <div className="card p-7 text-right bg-osp-cream/40 order-2 md:order-1">
          <h4 className="font-kufi font-bold text-2xl text-osp-green-800 mb-4">{VISION.kpis.title}</h4>
          <p className="text-osp-ink/75 leading-loose text-sm md:text-base">{VISION.kpis.body}</p>
        </div>

        {/* Pattern image — LEFT column in RTL; on mobile show FIRST */}
        <div className="rounded-2xl overflow-hidden order-1 md:order-2">
          <img
            src="/images/pattern.png"
            alt="نمط الهوية"
            className="w-full h-full object-cover min-h-[200px]"
          />
        </div>
      </section>
    </>
  )
}
