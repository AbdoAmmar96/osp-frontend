import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiTag, FiUsers, FiZap, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { HOME } from '../data/content'
import SectionTitle from '../components/ui/SectionTitle'
import PodcastCard  from '../components/ui/PodcastCard'
import PartnerLogos from '../components/ui/PartnerLogos'
import LatestNews   from '../components/ui/LatestNews'

function useEqualizeLines(ref) {
  useEffect(() => {
    const stretch = () => {
      const stack = ref.current
      if (!stack) return
      const target = stack.clientWidth
      const lines = stack.querySelectorAll('.hero-line-stretch')
      lines.forEach((el) => {
        el.style.display = 'inline-block'
        el.style.transform = 'none'
        const natural = el.scrollWidth
        if (natural > 0) {
          const scale = target / natural
          el.style.transform = `scaleX(${scale})`
          el.style.transformOrigin = 'center'
        }
      })
    }
    stretch()
    window.addEventListener('resize', stretch)
    return () => window.removeEventListener('resize', stretch)
  }, [ref])
}

export default function Home() {
  const heroStackRef = useRef(null)
  useEqualizeLines(heroStackRef)

  return (
    <>
      {/* ============ 1) HERO ============ */}
      <section className="relative h-[70vh] md:h-[80vh] min-h-[520px] overflow-hidden">
        <video
          src="/Video/osp -Website.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />

        <div className="relative h-full container-page flex flex-col items-center justify-end pb-10 md:pb-14 text-center text-white">
          <div ref={heroStackRef} className="hero-stack mb-5">
            <h1 className="font-kufi font-bold text-4xl md:text-6xl lg:text-7xl drop-shadow-lg hero-line-stretch">
              {HOME.hero.title.split(' ')[0]}
            </h1>
            <h1 className="font-kufi font-bold text-4xl md:text-6xl lg:text-7xl drop-shadow-lg hero-line-stretch mt-1">
              {HOME.hero.title.split(' ').slice(1).join(' ')}
            </h1>
            <p className="text-sm md:text-base lg:text-lg drop-shadow hero-line-stretch mt-3">
              {HOME.hero.subtitle}
            </p>
          </div>
          <a href="#soft-power" className="btn-lime">
            {HOME.hero.cta}
          </a>
        </div>
      </section>

      {/* ============ 2) SOFT POWER ============ */}
      <section id="soft-power" className="container-page py-16 md:py-24">
        <SectionTitle align="center" className="mb-6 stretched-title">{HOME.softPower.title}</SectionTitle>
        <p className="text-center max-w-3xl mx-auto text-osp-ink/80 leading-loose mb-12">
          {HOME.softPower.body}
        </p>

        {/* 2x2 grid — image + green quote + image + caption-image */}
        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {/* Tall left image — with caption overlay */}
          <div className="relative md:row-span-2 rounded-2xl overflow-hidden h-80 md:h-full min-h-[400px]">
            <img src={HOME.softPower.cards[0].src} alt="" className="img-rounded" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <p className="absolute bottom-4 inset-x-4 text-white text-sm md:text-base font-medium drop-shadow text-right">
              {HOME.softPower.cards[0].caption}
            </p>
          </div>

          {/* Green quote */}
          <div className="rounded-2xl bg-osp-lime-300 p-8 md:p-10 flex items-center justify-center text-center">
            <p className="font-kufi text-base md:text-lg text-osp-green-900 leading-loose font-medium">
              {HOME.softPower.cards[1].text}
            </p>
          </div>

          {/* Tall right image — with caption overlay */}
          <div className="relative md:row-span-2 rounded-2xl overflow-hidden h-80 md:h-full min-h-[400px]">
            <img src={HOME.softPower.cards[2].src} alt="" className="img-rounded" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <p className="absolute bottom-4 inset-x-4 text-white text-sm md:text-base font-medium drop-shadow text-right">
              {HOME.softPower.cards[2].caption}
            </p>
          </div>

          {/* Bottom image with caption overlay */}
          <div className="relative rounded-2xl overflow-hidden h-64">
            <img src={HOME.softPower.cards[3].src} alt="" className="img-rounded" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <p className="absolute bottom-4 inset-x-4 text-white text-sm md:text-base font-medium drop-shadow text-right">
              {HOME.softPower.cards[3].caption}
            </p>
          </div>
        </div>
      </section>

      {/* ============ 3) VISION LEADS ============ */}
      <section className="bg-white">
        {/* Top divider line */}
        <div className="container-page pt-10 md:pt-14">
          <hr className="border-osp-ink/15" />
        </div>

        <div className="container-page py-12 md:py-20">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-end">
            {/* Text — RIGHT column in RTL (DOM first, naturally right) */}
            <div className="text-right">
              <span aria-hidden className="block w-10 h-1.5 bg-osp-green-800 rounded-full mb-5" />

              <h2 className="font-kufi font-extrabold text-osp-green-800 mb-8 leading-tight kashida
                             text-3xl md:text-4xl lg:text-5xl">
                {HOME.visionLeads.title}
              </h2>
              <p className="text-osp-ink/80 leading-loose text-sm md:text-base">
                {HOME.visionLeads.body}
              </p>
            </div>

            {/* Image — LEFT column in RTL (DOM second, naturally left). Larger, bleeds tall. */}
            <div className="flex justify-center md:justify-end">
              <img
                src={HOME.visionLeads.leaders}
                alt="القيادة"
                className="w-full max-w-[640px] h-auto object-contain"
                draggable="false"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ 4) IDEA TO IMPACT ============ */}
      <IdeaToImpactSection />


      {/* ============ 5) PODCASTS ============ */}
      <section className="pattern-tile py-16 md:py-24 relative">
        <div className="absolute inset-0 bg-white/85" aria-hidden />
        <div className="container-page relative">
          <div className="flex items-end justify-between mb-10">
            <SectionTitle align="end">{HOME.podcasts.title}</SectionTitle>
            <Link to="/podcasts" className="btn-outline">{HOME.podcasts.moreCta}</Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {/* Left tall card */}
            <div className="md:col-span-1 md:row-span-2">
              <PodcastCard {...HOME.podcasts.items[0]} large />
            </div>
            {/* Top-right two */}
            <PodcastCard {...HOME.podcasts.items[1]} />
            <PodcastCard {...HOME.podcasts.items[2]} />
            {/* Bottom-right two */}
            <PodcastCard {...HOME.podcasts.items[3]} />
            <PodcastCard {...HOME.podcasts.items[4]} />
          </div>
        </div>
      </section>

      {/* ============ 6) VISION PILLARS (3 cards) ============ */}
      <VisionPillarsSection />


      {/* ============ 7) STATS ============ */}
      <section className="container-page py-12 md:py-20">
        <div className="text-center mb-12">
          <h2 className="section-title kashida mb-3 text-center">{HOME.stats.title}</h2>
          <p className="text-osp-ink/70">{HOME.stats.sub}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {/* "+100 million visitors" — TOP-RIGHT (in RTL), spans 2 columns */}
          <div className="card bg-osp-cream p-7 md:col-span-2">
            <h3 className="font-kufi font-bold text-right">
              <span className="text-osp-lime-500 text-4xl md:text-5xl align-top relative -top-1">{HOME.stats.big[1].value}</span>
              <span className="text-osp-green-800 text-2xl md:text-3xl ms-3">{HOME.stats.big[1].label}</span>
            </h3>
            <p className="text-osp-ink/70 text-sm text-right mt-3 leading-relaxed">{HOME.stats.big[1].body}</p>
          </div>

          {/* Big "200 stories" card — LEFT (last col in RTL), spans 2 rows */}
          <div className="card p-7 bg-osp-cream md:row-span-2">
            <h3 className="font-kufi font-bold text-right mb-2">
              <span className="text-osp-lime-500 text-4xl md:text-5xl align-top relative -top-1">{HOME.stats.big[0].value}</span>
              <span className="text-osp-green-800 text-3xl md:text-4xl ms-2">{HOME.stats.big[0].label}</span>
            </h3>
            <p className="text-osp-ink/70 text-sm text-right mb-5">{HOME.stats.big[0].sub}</p>
            <ul className="space-y-3">
              {HOME.stats.big[0].list.map((item, i) => (
                <li key={i} className="flex items-center justify-between border-t border-osp-ink/10 pt-3">
                  <FiArrowLeft className="text-osp-ink/50 rtl:rotate-180" />
                  <span className="text-osp-ink text-sm font-medium">{item}</span>
                  <span className="text-xs text-osp-ink/50 font-bold">0{i + 1}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom row: +8 (right) and +20 (left) */}
          {HOME.stats.big.slice(2).map((s, i) => (
            <div key={i} className="card bg-osp-cream p-7">
              <h3 className="font-kufi font-bold text-right">
                <span className="text-osp-lime-500 text-4xl md:text-5xl align-top relative -top-1">{s.value}</span>
                <span className="text-osp-green-800 text-2xl md:text-3xl ms-3">{s.label}</span>
              </h3>
              <p className="text-osp-ink/70 text-sm text-right mt-3 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ 8) DIGITAL TRANSFORMATION ============ */}
      <section
        className="relative text-white py-20 md:py-28"
        style={{
          backgroundImage:
            'linear-gradient(rgba(15,30,18,0.85), rgba(15,30,18,0.9)), url(/images/digital-map.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container-page text-right">
          <p className="text-osp-lime-300 font-bold text-sm mb-3">{HOME.digital.eyebrow}</p>
          <h2 className="font-kufi font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            {HOME.digital.title}
          </h2>
          <p className="text-white/85 max-w-2xl me-auto leading-loose mb-12">{HOME.digital.body}</p>

          <div className="grid md:grid-cols-3 gap-6">
            {HOME.digital.cols.map((c, i) => (
              <div key={i} className="text-right">
                <h3 className="text-osp-lime-300 font-kufi font-bold text-lg mb-1">{c.title}</h3>
                <p className="text-white/70 text-sm">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 9) PARTNERS ============ */}
      <PartnerLogos title={HOME.partners.title} logos={HOME.partners.logos} />

      <hr className="container-page border-osp-ink/10" />

      {/* ============ 10) LATEST NEWS ============ */}
      <LatestNews
        eyebrow={HOME.latestNews.eyebrow}
        title={HOME.latestNews.title}
        items={HOME.latestNews.items}
      />
    </>
  )
}

/* ===================== IDEA → IMPACT (carousel) ===================== */
function IdeaToImpactSection() {
  const cards = HOME.ideaToImpact.cards
  const [start, setStart] = useState(0)
  const visible = 2
  const total = cards.length

  const next = () => setStart((s) => (s + 1) % total)
  const prev = () => setStart((s) => (s - 1 + total) % total)

  const shown = Array.from({ length: visible }, (_, i) => cards[(start + i) % total])

  return (
    <section className="container-page py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-start">
        {/* Text — RIGHT in RTL */}
        <div className="text-right">
          <h2 className="font-kufi font-bold text-3xl md:text-4xl text-osp-green-800 mb-6 leading-snug">
            {HOME.ideaToImpact.title}
          </h2>
          <p className="text-osp-ink/80 leading-loose mb-6">
            {HOME.ideaToImpact.body}
          </p>
          <Link to="/articles" className="btn-outline">
            {HOME.ideaToImpact.cta} <FiArrowLeft />
          </Link>
        </div>

        {/* Cards carousel — LEFT in RTL */}
        <div className="relative">
          <button
            onClick={prev}
            aria-label="السابق"
            className="absolute -right-3 md:-right-5 top-1/2 -translate-y-1/2 z-10
                       w-10 h-10 rounded-full bg-white shadow-md border border-osp-ink/10
                       flex items-center justify-center text-osp-ink/70
                       hover:text-osp-green-800"
          >
            <FiChevronRight />
          </button>

          <button
            onClick={next}
            aria-label="التالي"
            className="absolute -left-3 md:-left-5 top-1/2 -translate-y-1/2 z-10
                       w-10 h-10 rounded-full bg-white shadow-md border border-osp-ink/10
                       flex items-center justify-center text-osp-ink/70
                       hover:text-osp-green-800"
          >
            <FiChevronLeft />
          </button>

          <div className="grid grid-cols-2 gap-4 md:gap-5">
            {shown.map((c, i) => (
              <article key={start + i} className="card">
                <img src={c.img} alt="" className="w-full h-56 md:h-72 object-cover" />
                <div className="p-3 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-xs font-bold text-osp-ink/60">{c.year}</span>
                    <span className="pill-tag">{c.tag}</span>
                  </div>
                  <p className="text-xs md:text-sm text-osp-ink/85 leading-relaxed">{c.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== VISION PILLARS (white default, image on hover) ===================== */
function VisionPillarsSection() {
  const { title, cards } = HOME.visionPillars
  const [hoverIdx, setHoverIdx] = useState(null)
  const isHovering = hoverIdx !== null

  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-white">
      {/* Background image layers — only visible on hover */}
      {cards.map((c, i) => (
        <div
          key={i}
          aria-hidden
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
          style={{
            backgroundImage: `url(${c.bgImg})`,
            opacity: hoverIdx === i ? 1 : 0,
          }}
        />
      ))}
      {/* Dark overlay only when an image shows */}
      <div
        aria-hidden
        className="absolute inset-0 bg-black/55 transition-opacity duration-500"
        style={{ opacity: isHovering ? 1 : 0 }}
      />

      {/* Content */}
      <div className="relative container-page">
        <h2
          className={`font-kufi font-bold text-3xl md:text-4xl lg:text-5xl text-center mb-12 kashida transition-colors duration-500 ${
            isHovering ? 'text-white' : 'text-osp-green-800'
          }`}
        >
          {title}
        </h2>

        <div
          className={`rounded-2xl border overflow-hidden transition-colors duration-500 ${
            isHovering ? 'border-white/20 backdrop-blur-[2px]' : 'border-osp-ink/10'
          }`}
        >
          <div
            className={`grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse transition-colors duration-500 ${
              isHovering ? 'divide-white/20' : 'divide-osp-ink/10'
            }`}
          >
            {cards.map((c, i) => (
              <article
                key={i}
                onMouseEnter={() => setHoverIdx(i)}
                onMouseLeave={() => setHoverIdx(null)}
                className={`p-7 md:p-8 text-right cursor-pointer transition-colors duration-500 ${
                  isHovering ? 'hover:bg-white/5' : 'hover:bg-osp-cream/30'
                }`}
              >
                <div
                  className={`mb-6 transition-colors duration-500 ${
                    isHovering ? 'text-white/90' : 'text-osp-lime-500'
                  }`}
                >
                  {c.icon === 'tag'    && <FiTag    className="text-3xl" />}
                  {c.icon === 'spark'  && <FiZap    className="text-3xl" />}
                  {c.icon === 'people' && <FiUsers  className="text-3xl" />}
                </div>
                <h3
                  className={`font-kufi font-bold text-2xl md:text-3xl mb-5 transition-colors duration-500 ${
                    isHovering ? 'text-white' : 'text-osp-green-800'
                  }`}
                >
                  {c.title}
                </h3>
                <p
                  className={`text-sm leading-loose transition-colors duration-500 ${
                    isHovering ? 'text-white/80' : 'text-osp-ink/75'
                  }`}
                >
                  {c.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

