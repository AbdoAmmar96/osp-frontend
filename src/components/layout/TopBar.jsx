import React, { useState } from 'react'
import { FiSearch, FiGlobe } from 'react-icons/fi'
import Logo from '../ui/Logo'

export default function TopBar() {
  const [q, setQ] = useState('')

  return (
    <div className="bg-white">
      <div className="container-page flex items-center justify-between gap-4 py-3">
        {/* Right (RTL: appears on right) — Logo */}
        <div className="flex items-center">
          <Logo size={48} dark={true} />
        </div>

        {/* Middle — search + language + contact */}
        <div className="flex items-center gap-4 ms-auto">
          <button
            type="button"
            aria-label="Change language"
            className="text-osp-ink/70 hover:text-osp-green-800 transition-colors"
          >
            <FiGlobe className="text-xl" />
          </button>

          <div className="hidden md:flex items-center gap-2 bg-gray-100/70 rounded-full px-4 py-1.5
                          border border-gray-200 focus-within:border-osp-green-700 transition-colors">
            <FiSearch className="text-osp-ink/50" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search"
              className="bg-transparent outline-none text-sm w-32 lg:w-40 placeholder:text-osp-ink/50"
            />
          </div>

          <a
            href="#contact"
            className="text-osp-ink/80 hover:text-osp-green-800 text-sm font-medium transition-colors"
          >
            تواصل معنا
          </a>
        </div>
      </div>
    </div>
  )
}
