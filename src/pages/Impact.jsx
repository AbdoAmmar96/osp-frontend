import React, { useState } from 'react'
import {
  FiGlobe, FiTrendingUp, FiUsers, FiPlus, FiMinus,
  FiZap, FiMapPin,
} from 'react-icons/fi'
import { FaHandshake, FaCoins, FaMosque } from 'react-icons/fa6'
import { IMPACT } from '../data/content'
import PageHero from '../components/ui/PageHero'
import SectionTitle from '../components/ui/SectionTitle'

const STAT_ICON = {
  'globe-osp': FiGlobe,
  'globe':     FiGlobe,
  'handshake': FaHandshake,
  'trend':     FiTrendingUp,
  'person':    FiUsers,
}

const STR_ICON = {
  'shake':     FaHandshake,
  'coins':     FaCoins,
  'lightning': FiZap,
  'map':       FiMapPin,
  'mosque':    FaMosque,
}

export default function Impact() {
  return (
    <>
      <PageHero title={IMPACT.hero.title} bg="/images/digital-map.png" />

      {/* Digital banner */}
      <section
        className="relative text-white py-16 md:py-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(15,30,18,0.85), rgba(15,30,18,0.92)), url(/images/digital-map.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container-page text-right">
          <p className="text-osp-lime-300 font-bold text-sm mb-3">{IMPACT.digitalBanner.eyebrow}</p>
          <h2 className="font-kufi font-bold text-3xl md:text-5xl lg:text-6xl mb-5 leading-tight">
            {IMPACT.digitalBanner.title}
          </h2>
          <p className="text-white/85 max-w-2xl me-auto leading-loose mb-12">{IMPACT.digitalBanner.body}</p>

          <div className="grid md:grid-cols-3 gap-6">
            {IMPACT.digitalBanner.cols.map((c, i) => (
              <div key={i} className="text-right">
                <h3 className="text-osp-lime-300 font-kufi font-bold text-lg mb-1">{c.title}</h3>
                <p className="text-white/70 text-sm">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Elements (5 vertical cards) */}
      <section className="container-page py-16 md:py-24">
        <h2 className="section-title kashida text-center mb-12 leading-relaxed">
          {IMPACT.elements.title}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {IMPACT.elements.items.map((e, i) => (
            <article key={i} className="relative rounded-2xl overflow-hidden h-72 md:h-[420px] group">
              <img src={e.img} alt="" className="absolute inset-0 w-full h-full object-cover
                                                 group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/40" />
              <h3 className="absolute top-4 inset-x-3 text-white font-kufi font-bold text-lg md:text-xl text-center leading-snug">
                {e.title}
              </h3>
            </article>
          ))}
        </div>
      </section>

      {/* Stats banner (green) */}
      <section className="bg-osp-green-800 text-white py-14 md:py-20">
        <div className="container-page text-center">
          <h2 className="font-kufi font-bold text-3xl md:text-4xl mb-2">{IMPACT.stats.title}</h2>
          <p className="text-white/85 mb-10">{IMPACT.stats.sub}</p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[...IMPACT.stats.items].reverse().map((s, i) => {
              const Icon = STAT_ICON[s.icon] || FiGlobe
              return (
                <div key={i} className="flex flex-col items-center">
                  <Icon className="text-osp-lime-300 text-3xl mb-3" />
                  <div className="font-kufi font-bold text-3xl md:text-4xl text-white">{s.value}</div>
                  <p className="text-white/80 text-xs md:text-sm mt-1">{s.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <CategoriesAccordion />

      {/* Strengths */}
      <section className="container-page py-14 md:py-20 grid md:grid-cols-2 gap-10 items-stretch">
        {/* Right (in RTL = first column): list of 5 strengths */}
        <div className="space-y-5 flex flex-col justify-center">
          {IMPACT.strengths.points.map((p, i) => {
            const Icon = STR_ICON[p.icon] || FiZap
            return (
              <div key={i} className="flex gap-4 items-start border-e-2 border-osp-lime-300 pe-5">
                <div className="text-right flex-1">
                  <h4 className="font-kufi font-bold text-lg text-osp-green-800 mb-1">{p.title}</h4>
                  <p className="text-osp-ink/70 text-sm leading-relaxed">{p.body}</p>
                </div>
                <Icon className="text-osp-green-800 text-2xl mt-1 shrink-0" />
              </div>
            )
          })}
        </div>

        {/* Left (in RTL = second column): green card with image and title */}
        <div className="relative rounded-3xl overflow-hidden bg-osp-green-800 text-white flex flex-col h-full">
          {/* Header content */}
          <div className="p-8 pb-6">
            <div className="text-center mb-4">
              <span className="eyebrow">{IMPACT.strengths.eyebrow}</span>
            </div>
            <h3 className="font-kufi font-bold text-3xl md:text-4xl text-center mb-3 leading-snug">
              {IMPACT.strengths.title}
            </h3>
            <div className="text-center">
              <span className="inline-block bg-osp-lime-300/30 text-white rounded-full px-4 py-1 text-xs">
                {IMPACT.strengths.note}
              </span>
            </div>
          </div>
          {/* Image fills remaining height */}
          <div className="flex-1 min-h-[260px] relative">
            <img
              src={IMPACT.strengths.img}
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-90"
            />
          </div>
        </div>
      </section>
    </>
  )
}

/* ===================== FAQ Accordion ===================== */
function CategoriesAccordion() {
  const [openIdx, setOpenIdx] = useState(0)
  return (
    <section className="container-page py-14 md:py-20">
      <div className="space-y-0 divide-y divide-osp-ink/15">
        {IMPACT.categories.items.map((c, i) => {
          const isOpen = openIdx === i
          return (
            <div key={i} className="py-2">
              <button
                onClick={() => setOpenIdx(isOpen ? -1 : i)}
                className="w-full flex items-center justify-between gap-6 py-5 group hover:bg-osp-cream/50 transition-colors rounded-lg px-2 text-right"
              >
                {/* Title — RIGHT in RTL (first child) */}
                <div className="flex items-center gap-4 flex-1">
                  <span className="font-kufi font-bold text-osp-lime-500 text-lg md:text-xl min-w-[2.5rem]">
                    {c.num}
                  </span>
                  <h3 className="font-kufi font-bold text-xl md:text-2xl text-osp-green-800">
                    {c.title}
                  </h3>
                </div>

                {/* Toggle icon — LEFT in RTL (last child) */}
                <span className="w-10 h-10 rounded-full border border-osp-ink/20 group-hover:border-osp-lime-400 group-hover:text-osp-lime-500 text-osp-ink/60 flex items-center justify-center transition-colors shrink-0">
                  {isOpen ? <FiMinus /> : <FiPlus />}
                </span>
              </button>

              {/* Body */}
              {isOpen && c.body && (
                <div className="px-2 pb-5 pe-14 text-right text-osp-ink/75 text-sm md:text-base leading-loose">
                  {c.body}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
