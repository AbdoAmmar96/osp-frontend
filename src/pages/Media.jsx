import React from 'react'
import { Link } from 'react-router-dom'
import { MEDIA } from '../data/content'
import PageHero     from '../components/ui/PageHero'
import SectionTitle from '../components/ui/SectionTitle'
import PodcastCard  from '../components/ui/PodcastCard'
import LatestNews   from '../components/ui/LatestNews'

export default function Media() {
  return (
    <>
      <PageHero title={MEDIA.hero.title} bg="/images/hero-riyadh.png" />

      {/* Video section (same as About / Vision) */}
      <section className="relative h-[70vh] md:h-[80vh] min-h-[520px] overflow-hidden">
        <video
          src="/Video/intro-osp.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-6 md:bottom-10 flex justify-center">
          <Link to="/videos" className="btn-lime">
            مشاهدة كل الفيديوهات
          </Link>
        </div>
      </section>

      {/* Podcasts grid */}
      <section className="pattern-tile py-14 md:py-20 relative">
        <div className="absolute inset-0 bg-white/85" />
        <div className="container-page relative">
          <div className="flex items-end justify-between mb-10">
            <SectionTitle align="end">{MEDIA.podcasts.title}</SectionTitle>
            <Link to="/podcasts" className="btn-outline">{MEDIA.podcasts.moreCta}</Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="md:row-span-2">
              <PodcastCard {...MEDIA.podcasts.items[0]} large />
            </div>
            <PodcastCard {...MEDIA.podcasts.items[1]} />
            <PodcastCard {...MEDIA.podcasts.items[2]} />
            <PodcastCard {...MEDIA.podcasts.items[3]} />
            <PodcastCard {...MEDIA.podcasts.items[4]} />
          </div>
        </div>
      </section>

      {/* Future banner */}
      <section
        className="relative text-white py-20 md:py-28 my-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(15,30,18,0.65), rgba(15,30,18,0.85)), url(' + MEDIA.futureBanner.bg + ')',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container-page grid md:grid-cols-2 gap-10 items-center">
          {/* Title + CTA — RIGHT in RTL (first column) */}
          <div className="text-right">
            <h2 className="font-kufi font-bold text-4xl md:text-5xl lg:text-6xl mb-5">
              {MEDIA.futureBanner.title}
            </h2>
            <button className="btn-outline !text-white !border-white/40 hover:!bg-white hover:!text-osp-green-800">
              {MEDIA.futureBanner.cta}
            </button>
          </div>
          {/* Body paragraph — LEFT in RTL (second column) */}
          <div className="text-right">
            <p className="text-white/85 leading-loose max-w-xl me-auto text-sm md:text-base">
              {MEDIA.futureBanner.body}
            </p>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <LatestNews
        eyebrow={MEDIA.latestNews.eyebrow}
        title={MEDIA.latestNews.title}
        items={MEDIA.latestNews.items}
      />
    </>
  )
}
