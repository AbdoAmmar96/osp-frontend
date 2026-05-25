import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaTiktok, FaYoutube, FaInstagram, FaXTwitter,
  FaFacebookF, FaLinkedinIn, FaSnapchat,
} from 'react-icons/fa6'
import { SITE, FOOTER_LINKS_LEFT, FOOTER_LINKS_RIGHT } from '../../data/content'

export default function Footer() {
  return (
    <footer
      className="relative text-white mt-12 overflow-hidden"
      style={{
        backgroundImage: 'url(/images/green-brush.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >

      <div className="container-page relative py-10 md:py-16">
        {/* Mobile: Row 1 = logo, Row 2 = 2-col links | Desktop: 3 cols */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">

          {/* Logo + tagline — top on mobile, RIGHT in RTL on desktop */}
          <div className="md:order-1 text-center md:text-right">
            <div className="inline-flex flex-col items-center md:items-end">
              <img
                src="/images/3NoSCubvPYMRLvQksIaHVxOhmo.png"
                alt="OSP — قوتنا الناعمة"
                className="h-20 md:h-24 w-auto mb-3 md:mb-4 brightness-0 invert"
              />
            </div>

            <div className="mt-2 font-kufi font-bold text-xl md:text-2xl leading-relaxed">
              <div>قواتنــــا الناعمـــــة</div>
              <div>هويتنــــا مصدر قوتنا</div>
            </div>
            <p className="text-white/75 text-xs md:text-sm mt-2 md:mt-3">نحو حضور عالمي مستدام للمملكة</p>

            <a href="#" className="inline-block mt-4 md:mt-6 text-xs md:text-sm underline underline-offset-4 hover:text-osp-lime-300 transition-colors">
              اكتشف المزيد حول قواتنا الناعمة
            </a>
          </div>

          {/* Links — on mobile: 2 columns side by side as one row */}
          <div className="md:contents grid grid-cols-2 gap-6">
            {/* Main site links */}
            <div className="md:order-2">
              <ul className="space-y-3 md:space-y-4 text-center">
                {FOOTER_LINKS_RIGHT.map((l) => (
                  <li key={l.to + l.label}>
                    <Link
                      to={l.to}
                      className="text-white/85 hover:text-osp-lime-300 transition-colors text-sm md:text-base"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Secondary links */}
            <div className="md:order-3">
              <ul className="space-y-3 md:space-y-4 text-center md:text-start">
                {FOOTER_LINKS_LEFT.map((l) => (
                  <li key={l.to + l.label}>
                    <Link
                      to={l.to}
                      className="text-white/85 hover:text-osp-lime-300 transition-colors text-sm md:text-base"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row: social (LEFT) + copyright (RIGHT) */}
      <div className="relative border-t border-white/15">
        <div className="container-page flex flex-col md:flex-row-reverse items-center justify-between gap-4 py-6">
          {/* Copyright — RIGHT in RTL row */}
          <div className="text-white/75 text-xs">
            <span>الشروط والأحكام &nbsp;|&nbsp; {SITE.year}  {SITE.copyright}</span>
          </div>

          {/* Social icons — LEFT */}
          <div className="flex items-center gap-3">
            <SocialLink href={SITE.social.tiktok}    Icon={FaTiktok}    />
            <SocialLink href={SITE.social.youtube}   Icon={FaYoutube}   />
            <SocialLink href={SITE.social.instagram} Icon={FaInstagram} />
            <SocialLink href={SITE.social.x}         Icon={FaXTwitter}  />
            <SocialLink href={SITE.social.facebook}  Icon={FaFacebookF} />
            <SocialLink href={SITE.social.linkedin}  Icon={FaLinkedinIn}/>
            <SocialLink href={SITE.social.snapchat}  Icon={FaSnapchat}  />
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ href, Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 flex items-center justify-center rounded-full
                 text-white/85 hover:text-osp-lime-300 hover:bg-white/10 transition-all"
    >
      <Icon className="text-lg" />
    </a>
  )
}
