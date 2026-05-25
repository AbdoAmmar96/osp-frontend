import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import Logo from '../ui/Logo'
import { NAV } from '../../data/content'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container-page flex items-center gap-3 py-3">
        {/* Mobile burger — RIGHT in RTL (first DOM child) */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Open menu"
          aria-expanded={open}
          className="lg:hidden p-2 text-osp-green-800 order-first"
        >
          {open ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
        </button>

        {/* Far RIGHT (RTL): Logo — first DOM child after burger on mobile, first inline on desktop */}
        <div className="flex items-center shrink-0 ps-2 ms-auto lg:ms-0 lg:order-first">
          <Logo size={56} />
        </div>

        {/* Nav links — push to LEFT in RTL via ms-auto, starts with "الرئيسية" */}
        <ul className="hidden lg:flex items-center gap-0 xl:gap-1 ms-auto order-last">
          {NAV.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  [
                    'text-xs xl:text-sm font-medium px-2 xl:px-3 py-2 whitespace-nowrap transition-colors',
                    isActive
                      ? 'text-osp-lime-500 font-bold'
                      : 'text-osp-ink hover:text-osp-green-800',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white animate-fade-up">
          <ul className="container-page py-3 flex flex-col gap-1">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    [
                      'block py-2.5 px-2 text-sm font-medium rounded transition-colors',
                      isActive
                        ? 'text-osp-lime-500 font-bold bg-osp-lime-50'
                        : 'text-osp-ink hover:bg-gray-50',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
