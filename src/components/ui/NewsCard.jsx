import React from 'react'
import { Link } from 'react-router-dom'

export default function NewsCard({ img, tag, title, cta = 'اقرأ المزيد', to = '/articles' }) {
  return (
    <article className="card group">
      <div className="overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-44 md:h-52 object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-5 bg-white">
        <span className="pill-tag mb-3">{tag}</span>
        <h3 className="font-kufi text-lg leading-snug text-osp-ink mt-2 mb-4">
          {title}
        </h3>
        <Link
          to={to}
          className="inline-block text-xs text-osp-ink/80 hover:text-osp-green-800 border border-osp-ink/20
                     rounded-full px-4 py-1.5 transition-colors"
        >
          {cta}
        </Link>
      </div>
    </article>
  )
}
