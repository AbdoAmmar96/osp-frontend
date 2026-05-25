import React, { useState } from 'react'
import { FiPhone, FiMail, FiFilter } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export default function Newsletter() {
  const [type, setType]   = useState('all')
  const [whatsapp, setW]  = useState('')
  const [email, setE]     = useState('')

  return (
    <section className="container-page py-12 md:py-16" id="newsletter">
      <div className="newsletter-box grid md:grid-cols-2 gap-8 md:gap-10 items-center">

        {/* Title side (right in RTL) */}
        <div className="text-white order-1">
          <h2 className="font-kufi font-bold text-3xl md:text-4xl mb-3">النشرة البريدية</h2>
          <p className="text-white/85 leading-loose text-sm md:text-base">
            اشترك الآن في نشرة قواتنا الناعمة لتصلك آخـــر برامجنا وفعالياتنــــــا
          </p>
        </div>

        {/* Form side */}
        <div className="space-y-3 order-2">
          {/* Type selector */}
          <div className="flex items-center gap-3 bg-osp-lime-300/90 rounded-full px-5 py-2.5">
            <FiFilter className="text-osp-green-900" />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="flex-1 bg-transparent text-osp-green-900 font-bold outline-none cursor-pointer text-sm"
            >
              <option value="all">اختر نوع الاشتراك</option>
              <option value="news">الأخبار</option>
              <option value="events">الفعاليات</option>
              <option value="podcasts">البودكاست</option>
            </select>
          </div>

          {/* WhatsApp row */}
          <div className="flex items-center gap-2 bg-white rounded-full pe-2 ps-5">
            <FaWhatsapp className="text-osp-green-800 text-lg" />
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setW(e.target.value)}
              placeholder="ادخل رقم الواتساب"
              dir="rtl"
              className="flex-1 bg-transparent text-osp-ink text-sm py-2.5 outline-none placeholder:text-osp-ink/50"
            />
            <button
              type="button"
              onClick={() => alert('شكراً لاشتراكك! ' + whatsapp)}
              className="btn-lime !py-1.5 !px-5 text-xs"
            >
              اشترك الآن
            </button>
          </div>

          {/* Email row */}
          <div className="flex items-center gap-2 bg-white rounded-full pe-2 ps-5">
            <FiMail className="text-osp-green-800 text-lg" />
            <input
              type="email"
              value={email}
              onChange={(e) => setE(e.target.value)}
              placeholder="ادخل البريد الالكتروني"
              dir="rtl"
              className="flex-1 bg-transparent text-osp-ink text-sm py-2.5 outline-none placeholder:text-osp-ink/50"
            />
            <button
              type="button"
              onClick={() => alert('شكراً لاشتراكك! ' + email)}
              className="btn-lime !py-1.5 !px-5 text-xs"
            >
              اشترك الآن
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
