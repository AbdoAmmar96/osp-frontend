import React, { useEffect, useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import NewsCard from './NewsCard'

const PAGE_SIZE = 3
const AUTOPLAY_MS = 5000

export default function LatestNews({ eyebrow, title, items }) {
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE))
  const [page, setPage] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = () => setPage((p) => (p + 1) % totalPages)
  const prev = () => setPage((p) => (p - 1 + totalPages) % totalPages)

  useEffect(() => {
    if (paused || totalPages <= 1) return
    const id = setInterval(next, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, totalPages])

  const start = page * PAGE_SIZE
  const shown = items.slice(start, start + PAGE_SIZE)

  return (
    <section
      className="container-page py-14 md:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-start justify-between mb-10 gap-6">
        {/* Title side */}
        <div className="text-right">
          {eyebrow && <span className="eyebrow mb-3 inline-block">{eyebrow}</span>}
          <h2 className="section-title">{title}</h2>
        </div>

        {/* Arrows */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={prev}
            aria-label="السابق"
            className="w-10 h-10 rounded-full border border-osp-ink/15 hover:border-osp-green-800
                       text-osp-ink hover:text-osp-green-800 flex items-center justify-center
                       transition-colors"
          >
            <FiArrowRight />
          </button>
          <button
            onClick={next}
            aria-label="التالي"
            className="w-10 h-10 rounded-full bg-osp-ink text-white hover:bg-osp-green-800
                       flex items-center justify-center transition-colors"
          >
            <FiArrowLeft />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {shown.map((n, i) => (
          <NewsCard key={`${page}-${i}`} {...n} />
        ))}
      </div>
    </section>
  )
}
