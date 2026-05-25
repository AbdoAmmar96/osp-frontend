import React, { useEffect, useState } from 'react'
import { FiEye, FiTarget, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { FaMicrophoneLines } from 'react-icons/fa6'
import { ABOUT } from '../data/content'
import SectionTitle from '../components/ui/SectionTitle'
import PageHero from '../components/ui/PageHero'

const TAGLINE_WORDS = ['إرثنا', 'قوتنا']
const TAGLINE_INTERVAL_MS = 2500

export default function About() {
  return (
    <div
      style={{
        backgroundColor: '#f8f5ed',
        backgroundImage: 'url(/images/back.avif)',
        // backgroundSize: 'cover',
        backgroundPosition: 'center',
        // backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* ============ 1) PAGE TITLE BANNER ============ */}
      <PageHero title={ABOUT.hero.title} bg="/images/hero-riyadh.png" />

      {/* ============ 2) VIDEO (no overlay, same as home hero) ============ */}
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

      {/* ============ 3) ANIMATED TAGLINE ============ */}
      <AnimatedTagline />

      {/* ============ 3.5) CEO MESSAGE ============ */}
      <section className="container-page pb-14 md:pb-20">
        {/* Use flex-row-reverse so the visual order in RTL is: portrait RIGHT, message LEFT */}
        <div className="flex flex-col md:flex-row-reverse gap-8 md:gap-12 items-start">
          {/* CEO portrait — pinned to the RIGHT in RTL, shown in full (not cropped) */}
          <div className="shrink-0 flex justify-center md:justify-start w-full md:w-80">
            <img
              src={ABOUT.ceo.photo}
              alt={ABOUT.ceo.name}
              className="w-64 md:w-80 h-auto object-contain"
            />
          </div>

          {/* CEO message — takes the rest of the width on the LEFT in RTL */}
          <div className="relative text-right flex-1 min-w-0">
            {/* Opening quote — top right (large lime) */}
            <span
              aria-hidden
              className="absolute -top-10 md:-top-12 right-0 text-osp-lime-400 font-bold text-6xl md:text-7xl leading-none select-none"
            >
              &ldquo;
            </span>

            <h3 className="font-kufi font-bold text-lg md:text-xl text-osp-green-800 mb-4 pe-10">
              {ABOUT.ceo.title}
            </h3>

            <div className="text-osp-ink/75 leading-loose text-xs md:text-sm space-y-3">
              {ABOUT.ceo.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Closing quote — bottom left (mirrored) */}
            <span
              aria-hidden
              className="block text-osp-lime-400 font-bold text-5xl md:text-6xl leading-none text-left mt-1 select-none"
            >
              &rdquo;
            </span>

            {/* CEO name — below the message content */}
            <p className="font-kufi font-bold text-osp-green-800 text-sm md:text-base mt-4 text-right leading-snug">
              {ABOUT.ceo.name}
            </p>
          </div>
        </div>
      </section>

      {/* ============ 4) IMPACT TEXT + RIYADH IMAGE ============ */}
      <section className="container-page py-14 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Text — RIGHT in RTL (first column) */}
          <div className="text-right order-2 md:order-1">
            <h2 className="font-kufi font-bold text-3xl md:text-4xl text-osp-green-800 mb-5 leading-snug">
              تأثير القوة الناعمة في الشعوب
              <br />
              <span className="text-osp-lime-500">السعودية نموذجاً</span>
            </h2>
            <p className="text-osp-ink/80 leading-loose">
              منصة استراتيجية متخصصة في تفعيل وتعزيز القوة الناعمة للمملكة العربية السعودية،
              من خلال إنتاج محتوى إعلامي مبتكر وبناء مبادرات نوعية تُسهم في تشكيل صورة ذهنية مؤثرة
              على المستوى المحلي والعالمي. تعمل المنصة وفق رؤية متكاملة تجمع بين الإبداع والتقنية
              والشراكات الاستراتيجية، بهدف إيصال الرسالة السعودية بأسلوب حديث يعكس الهوية ويعزّز
              الحضور في المشهد الدولي.
            </p>
          </div>

          {/* Image — LEFT in RTL (second column) */}
          <div className="rounded-2xl overflow-hidden h-80 md:h-96 order-1 md:order-2">
            <img
              src="/images/saudi-flags.png"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ============ 5) VISION / MISSION / VALUES ============ */}
      <section className="py-14 md:py-20">
        <div className="container-page">
          <div className="grid md:grid-cols-3 gap-6">
            {ABOUT.vmv.map((c, i) => (
              <article
                key={i}
                className="card p-8 text-right hover:-translate-y-1 transition-transform bg-white"
              >
                <div className="text-osp-lime-500 text-3xl mb-4 ms-auto inline-block">
                  {c.icon === 'eye'    && <FiEye />}
                  {c.icon === 'mic'    && <FaMicrophoneLines />}
                  {c.icon === 'target' && <FiTarget />}
                </div>
                <h3 className="font-kufi font-bold text-2xl text-osp-green-800 mb-4">{c.title}</h3>
                <p className="text-osp-ink/75 text-sm leading-loose whitespace-pre-line">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 6) TIMELINE (5 cards in a row) ============ */}
      <TimelineSection />

      {/* ============ 7) ORGANIZATIONAL STRUCTURE ============ */}
      <section className="container-page py-16 md:py-24">
        <SectionTitle className="mb-4 kashida">{ABOUT.org.title}</SectionTitle>
        <p className="text-right max-w-3xl text-osp-ink/75 leading-loose mb-12">
          {ABOUT.org.body}
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ABOUT.org.departments.map((d, i) => (
            <article
              key={i}
              className="relative rounded-2xl overflow-hidden shadow-card hover:shadow-card-h
                         transition-shadow h-64 group"
            >
              <img
                src={d.img}
                alt=""
                className="absolute inset-0 w-full h-full object-cover
                           group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 text-white text-right">
                <h3 className="font-kufi font-bold text-lg md:text-xl mb-1">{d.title}</h3>
                <p className="text-white/80 text-xs leading-relaxed">{d.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="btn-green">{ABOUT.org.cta}</button>
        </div>
      </section>
    </div>
  )
}

/* ===================== Animated tagline ===================== */
function AnimatedTagline() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % TAGLINE_WORDS.length), TAGLINE_INTERVAL_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="container-page py-12 md:py-16 text-center">
      <h2 className="font-kufi font-bold text-3xl md:text-5xl lg:text-6xl text-osp-green-800">
        هويتنا
        <span className="text-osp-lime-500 mx-3">مصدر</span>
        <span
          key={idx}
          className="inline-block text-osp-green-800 animate-fade-up"
          style={{ minWidth: '4ch' }}
        >
          {TAGLINE_WORDS[idx]}
        </span>
      </h2>
    </section>
  )
}

/* ===================== TIMELINE (5 cards in a row, autoplay) ===================== */
function TimelineSection() {
  const slides = ABOUT.timeline
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = slides.length

  const next = () => setActive((a) => (a + 1) % total)
  const prev = () => setActive((a) => (a - 1 + total) % total)

  useEffect(() => {
    if (paused) return
    const id = setInterval(next, 4000)
    return () => clearInterval(id)
  }, [paused])

  return (
    <section
      className="bg-gradient-to-b from-osp-green-900 to-osp-green-800 py-16 md:py-24 text-white relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-page">
        <h2 className="font-kufi font-bold text-2xl md:text-4xl text-center mb-12 kashida leading-snug">
          تأثير القوة الناعمة في الشعوب السعودية نموذجاً
        </h2>

        {/* Year dots row */}
        <div className="relative mb-8">
          <div className="absolute top-1.5 inset-x-0 h-px bg-white/20" />
          <div className="flex justify-between items-start text-xs relative px-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setActive(i)}
                className="flex flex-col items-center gap-2 max-w-[140px] text-center group"
              >
                <div className={`w-3 h-3 rounded-full transition-all ${
                  i === active
                    ? 'bg-osp-lime-300 ring-4 ring-osp-lime-300/30'
                    : 'bg-white/70 group-hover:bg-white'
                }`} />
                <span className={`mt-1 px-1 whitespace-nowrap ${i === active ? 'text-osp-lime-300 font-bold' : 'text-white/80'}`}>
                  {s.year}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 5 cards in a row — active is highlighted, others dimmed */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {slides.map((s, i) => {
            const isActive = i === active
            return (
              <button
                key={s.id}
                onClick={() => setActive(i)}
                className={`text-right rounded-xl p-4 md:p-5 transition-all duration-300
                            ${isActive
                              ? 'bg-osp-cream text-osp-ink shadow-xl scale-[1.02]'
                              : 'bg-transparent text-white/60 hover:text-white/90'}`}
              >
                <div className={`text-[10px] mb-2 ${isActive ? 'text-osp-ink/50' : 'text-white/40'}`}>
                  Slide {i + 1}
                </div>
                <h3 className={`font-kufi font-bold text-sm md:text-base mb-2 ${
                  isActive ? 'text-osp-green-800' : 'text-osp-lime-300/70'
                }`}>
                  {s.title}
                </h3>
                <p className={`text-[11px] md:text-xs leading-relaxed ${
                  isActive ? 'text-osp-ink/80' : 'text-white/60'
                }`}>
                  {s.body}
                </p>
              </button>
            )
          })}
        </div>

        {/* Arrows below */}
        <div className="flex justify-center gap-3 mt-8">
          <button
            onClick={prev}
            aria-label="السابق"
            className="w-11 h-11 rounded-full border border-white/30 hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <FiChevronRight />
          </button>
          <button
            onClick={next}
            aria-label="التالي"
            className="w-11 h-11 rounded-full border border-white/30 hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <FiChevronLeft />
          </button>
        </div>
      </div>
    </section>
  )
}
