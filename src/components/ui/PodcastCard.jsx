import React from 'react'
import { Link } from 'react-router-dom'
import { FaPlay } from 'react-icons/fa6'

export default function PodcastCard({ img, duration, title, sub, large = false }) {
  return (
    <Link to="/podcasts" className={`card group block ${large ? 'h-full flex flex-col' : ''}`}>
      <div className={`relative ${large ? 'flex-1 min-h-0' : ''}`}>
        <img
          src={img}
          alt={title}
          className={`w-full object-cover ${large ? 'h-full absolute inset-0' : 'h-48 md:h-52'}`}
          loading="lazy"
        />
        {/* Duration chip */}
        <span className="absolute top-3 start-3 bg-white/95 text-osp-ink text-xs font-bold rounded-md px-2 py-0.5">
          {duration}
        </span>
        {/* Play icon (decorative, the whole card is the link) */}
        <span
          aria-hidden
          className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-white/90 group-hover:bg-white
                     text-osp-green-800 flex items-center justify-center
                     shadow-lg group-hover:scale-110 transition-transform"
        >
          <FaPlay className="ms-0.5" />
        </span>
      </div>
      <div className="bg-osp-green-800 text-white px-5 py-4">
        <h3 className="font-bold text-base md:text-lg mb-1">{title}</h3>
        <p className="text-white/75 text-xs md:text-sm">{sub}</p>
      </div>
    </Link>
  )
}
