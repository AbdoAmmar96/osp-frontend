import React, { useEffect, useRef, useState } from 'react'
import { FaPlay, FaPause } from 'react-icons/fa6'
import PageHero from '../components/ui/PageHero'
import SectionTitle from '../components/ui/SectionTitle'
import { api, storageUrl } from '../lib/api'

export default function Podcasts() {
  const [items, setItems]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const [playingId, setPlayingId] = useState(null)
  const audioRef = useRef(null)

  useEffect(() => {
    let alive = true
    api.podcasts()
      .then((res) => { if (alive) setItems(Array.isArray(res) ? res : res.data || []) })
      .catch((e)  => { if (alive) setError(e.message) })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [])

  const toggle = (podcast) => {
    if (playingId === podcast.id) {
      audioRef.current?.pause()
      setPlayingId(null)
      return
    }
    setPlayingId(podcast.id)
  }

  return (
    <>
      <PageHero title="البودكاست" bg="/images/hero-riyadh.png" />

      <section className="container-page py-14 md:py-20">
        <SectionTitle align="center" className="mb-12">مكتبة البودكاست</SectionTitle>

        {loading && <div className="text-center text-osp-ink/60 py-20">جارٍ التحميل…</div>}
        {error && !loading && <div className="text-center text-red-600 py-20">تعذّر التحميل: {error}</div>}
        {!loading && !error && items.length === 0 && (
          <div className="text-center text-osp-ink/60 py-20">لا توجد حلقات منشورة حالياً.</div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p) => (
            <PodcastCard
              key={p.id}
              podcast={p}
              isPlaying={playingId === p.id}
              onToggle={() => toggle(p)}
            />
          ))}
        </div>

        {playingId && (
          <div className="fixed bottom-0 inset-x-0 bg-osp-green-900 text-white p-4 shadow-2xl z-40">
            <div className="container-page flex items-center gap-4">
              <audio
                ref={audioRef}
                src={storageUrl(items.find((x) => x.id === playingId)?.audio_url)}
                autoPlay
                controls
                onEnded={() => setPlayingId(null)}
                className="flex-1"
              />
              <button
                onClick={() => { audioRef.current?.pause(); setPlayingId(null) }}
                className="text-white/80 hover:text-white text-2xl"
                aria-label="إغلاق"
              >
                ×
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  )
}

function PodcastCard({ podcast, isPlaying, onToggle }) {
  const img = podcast.image ? storageUrl(podcast.image) : '/images/pod-kingdom.png'
  return (
    <article className="card group">
      <div className="relative">
        <img
          src={img}
          alt={podcast.title}
          className="w-full h-48 md:h-52 object-cover"
          loading="lazy"
        />
        {podcast.duration && (
          <span className="absolute top-3 start-3 bg-white/95 text-osp-ink text-xs font-bold rounded-md px-2 py-0.5">
            {podcast.duration}
          </span>
        )}
        <button
          onClick={onToggle}
          aria-label={isPlaying ? 'إيقاف' : 'تشغيل'}
          className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-white/95 hover:bg-white
                     text-osp-green-800 flex items-center justify-center shadow-lg
                     group-hover:scale-110 transition-transform"
        >
          {isPlaying ? <FaPause /> : <FaPlay className="ms-0.5" />}
        </button>
      </div>
      <div className="bg-osp-green-800 text-white px-5 py-4">
        <h3 className="font-bold text-base md:text-lg mb-1">{podcast.title}</h3>
        {podcast.subtitle && (
          <p className="text-white/75 text-xs md:text-sm">{podcast.subtitle}</p>
        )}
      </div>
    </article>
  )
}
