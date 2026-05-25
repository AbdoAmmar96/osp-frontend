import React, { useState } from 'react'
import { FiMail, FiFilter } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { api } from '../../lib/api'

export default function Newsletter() {
  const [type, setType]   = useState('all')
  const [whatsapp, setW]  = useState('')
  const [email, setE]     = useState('')
  const [busy, setBusy]   = useState(false)

  const submit = async (kind) => {
    if (busy) return
    const payload = {
      subscription_type: type,
      ...(kind === 'whatsapp' ? { whatsapp } : { email }),
    }
    if (!payload[kind]) {
      alert(kind === 'whatsapp' ? 'من فضلك أدخل رقم الواتساب' : 'من فضلك أدخل البريد الإلكتروني')
      return
    }
    setBusy(true)
    try {
      const res = await api.subscribe(payload)
      alert(res.message || 'تم الاشتراك بنجاح')
      if (kind === 'whatsapp') setW(''); else setE('')
    } catch (e) {
      alert(e.message || 'تعذّر الاشتراك، حاول مرة أخرى')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="container-page py-8 md:py-16" id="newsletter">
      <div className="newsletter-box grid md:grid-cols-2 gap-5 md:gap-10 items-center">

        {/* Title side (right in RTL) */}
        <div className="text-white order-1">
          <h2 className="font-kufi font-bold text-xl md:text-4xl mb-2 md:mb-3">النشرة البريدية</h2>
          <p className="text-white/85 leading-loose text-xs md:text-base">
            اشترك الآن في نشرة قواتنا الناعمة لتصلك آخـــر برامجنا وفعالياتنــــــا
          </p>
        </div>

        {/* Form side */}
        <div className="space-y-2 md:space-y-3 order-2">
          {/* Type selector */}
          <div className="flex items-center gap-2 md:gap-3 bg-osp-lime-300/90 rounded-full px-3 md:px-5 py-1.5 md:py-2.5">
            <FiFilter className="text-osp-green-900 text-sm md:text-base" />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="flex-1 bg-transparent text-osp-green-900 font-bold outline-none cursor-pointer text-xs md:text-sm"
            >
              <option value="all">اختر نوع الاشتراك</option>
              <option value="news">الأخبار</option>
              <option value="events">الفعاليات</option>
              <option value="podcasts">البودكاست</option>
            </select>
          </div>

          {/* WhatsApp row */}
          <div className="flex items-center gap-2 bg-white rounded-full pe-1.5 md:pe-2 ps-3 md:ps-5">
            <FaWhatsapp className="text-osp-green-800 text-base md:text-lg" />
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setW(e.target.value)}
              placeholder="ادخل رقم الواتساب"
              dir="rtl"
              className="flex-1 bg-transparent text-osp-ink text-xs md:text-sm py-1.5 md:py-2.5 outline-none placeholder:text-osp-ink/50 min-w-0"
            />
            <button
              type="button"
              disabled={busy}
              onClick={() => submit('whatsapp')}
              className="btn-lime !py-1 md:!py-1.5 !px-3 md:!px-5 !text-[10px] md:!text-xs whitespace-nowrap disabled:opacity-50"
            >
              {busy ? '...' : 'اشترك الآن'}
            </button>
          </div>

          {/* Email row */}
          <div className="flex items-center gap-2 bg-white rounded-full pe-1.5 md:pe-2 ps-3 md:ps-5">
            <FiMail className="text-osp-green-800 text-base md:text-lg" />
            <input
              type="email"
              value={email}
              onChange={(e) => setE(e.target.value)}
              placeholder="ادخل البريد الالكتروني"
              dir="rtl"
              className="flex-1 bg-transparent text-osp-ink text-xs md:text-sm py-1.5 md:py-2.5 outline-none placeholder:text-osp-ink/50 min-w-0"
            />
            <button
              type="button"
              disabled={busy}
              onClick={() => submit('email')}
              className="btn-lime !py-1 md:!py-1.5 !px-3 md:!px-5 !text-[10px] md:!text-xs whitespace-nowrap disabled:opacity-50"
            >
              {busy ? '...' : 'اشترك الآن'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
