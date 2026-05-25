import React, { useEffect, useState } from 'react'
import { FaPlay } from 'react-icons/fa6'
import PageHero from '../components/ui/PageHero'
import SectionTitle from '../components/ui/SectionTitle'
import { api, storageUrl } from '../lib/api'

/* Turn a YouTube/Vimeo URL into an embed URL. Strips extra query params
   like ?t=, ?si=, etc. since they sometimes confuse the iframe player. */
function getEmbedUrl(url) {
  if (!url) return null
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/)
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?rel=0&modestbranding=1`
  const vm = url.match(/vimeo\.com\/(\d+)/)
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`
  return url
}

export default function Videos() {
  const [data, setData] = useState({ data: [] })
  const [active, setActive] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let alive = true
    api.videos({ per_page: 24 })
      .then((res) => { if (alive) setData(res) })
      .catch((e)  => { if (alive) setError(e.message) })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [])

  return (
    <>
      <PageHero title="الفيديوهات" bg="/images/hero-riyadh.png" />

      <section className="container-page py-14 md:py-20">
        <SectionTitle align="center" className="mb-12">مكتبة الفيديوهات</SectionTitle>

        {loading && <div className="text-center text-osp-ink/60 py-20">جارٍ التحميل…</div>}
        {error && !loading && <div className="text-center text-red-600 py-20">تعذّر التحميل: {error}</div>}
        {!loading && !error && data.data.length === 0 && (
          <div className="text-center text-osp-ink/60 py-20">لا توجد فيديوهات منشورة حالياً.</div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.data.map((v) => (
            <VideoCard key={v.id} video={v} onPlay={() => setActive(v)} />
          ))}
        </div>
      </section>

      {active && <VideoModal video={active} onClose={() => setActive(null)} />}
    </>
  )
}

function VideoCard({ video, onPlay }) {
  return (
    <button
      onClick={onPlay}
      className="card group relative text-right block overflow-hidden"
    >
      <div className="relative aspect-video bg-osp-green-900 overflow-hidden">
        {video.thumbnail ? (
          <img
            src={storageUrl(video.thumbnail)}
            alt={video.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : null}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-white/95 text-osp-green-800 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <FaPlay className="ms-1" />
          </div>
        </div>
        {video.duration && (
          <span className="absolute top-3 start-3 bg-white/95 text-osp-ink text-xs font-bold rounded-md px-2 py-0.5">
            {video.duration}
          </span>
        )}
      </div>
      <div className="p-4">
        {video.category && <span className="pill-tag mb-2 inline-block">{video.category}</span>}
        <h3 className="font-kufi font-bold text-base text-osp-green-800 mb-1 leading-snug">
          {video.title}
        </h3>
        {video.description && (
          <p className="text-osp-ink/70 text-xs leading-relaxed line-clamp-2">{video.description}</p>
        )}
      </div>
    </button>
  )
}

function VideoModal({ video, onClose }) {
  const embed = getEmbedUrl(video.video_url)
  const file  = video.video_file ? storageUrl(video.video_file) : null

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute -top-10 left-0 text-white hover:text-osp-lime-300 text-3xl"
          aria-label="إغلاق"
        >
          ×
        </button>
        <div className="aspect-video bg-black rounded-xl overflow-hidden">
          {file ? (
            <video src={file} controls autoPlay className="w-full h-full" />
          ) : embed ? (
            <iframe
              src={embed}
              title={video.title}
              className="w-full h-full"
              frameBorder="0"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white">
              لا يوجد مصدر للفيديو
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-4 mt-4">
          <h2 className="text-white font-kufi font-bold text-xl text-right">{video.title}</h2>
          {video.video_url && (
            <a
              href={video.video_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-osp-lime-300 hover:text-osp-lime-400 text-sm whitespace-nowrap"
            >
              فتح على المنصة الأصلية ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
