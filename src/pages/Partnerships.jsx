import React, { useState } from 'react'
import { PARTNERSHIPS } from '../data/content'
import PageHero     from '../components/ui/PageHero'
import SectionTitle from '../components/ui/SectionTitle'
import PartnerLogos from '../components/ui/PartnerLogos'

const PARTNER_COLORS = [
  'text-osp-lime-500',
  'text-osp-green-700',
  'text-osp-lime-500',
  'text-osp-green-700',
  'text-osp-lime-500',
  'text-osp-green-700',
]

import { api } from '../lib/api'

export default function Partnerships() {
  const [form, setForm] = useState({})
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    try {
      const res = await api.requestPartnership({
        full_name:        form.fullName || form.name || '',
        email:            form.email    || '',
        phone:            form.phone    || '',
        whatsapp:         form.whatsapp || '',
        partnership_type: form.partnershipType || form.type || '',
        details:          form.details  || form.message || '',
      })
      alert(res.message || 'تم إرسال الطلب بنجاح')
      setForm({})
    } catch (err) {
      alert(err.message || 'تعذّر إرسال الطلب، حاول مرة أخرى')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageHero title={PARTNERSHIPS.hero.title} bg="/images/hero-riyadh.png" />

      {/* Intro */}
      <section className="container-page py-14 md:py-20 text-center">
        <SectionTitle align="center" className="mb-6">{PARTNERSHIPS.introTitle}</SectionTitle>
        <p className="max-w-3xl mx-auto text-osp-ink/80 leading-loose">{PARTNERSHIPS.introBody}</p>
      </section>

      {/* Partnership types — 2 cols */}
      <section className="container-page pb-14">
        <div className="grid md:grid-cols-2 gap-5">
          {PARTNERSHIPS.types.map((t, i) => (
            <article key={i} className="card p-6 text-right hover:-translate-y-0.5 transition-transform">
              <h3 className="font-kufi font-bold text-lg mb-2">
                <span className={PARTNER_COLORS[i % PARTNER_COLORS.length]}>{t.title}:</span>
                <span className="text-osp-ink"> </span>
              </h3>
              <p className="text-osp-ink/75 text-sm leading-loose">{t.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Partner logos */}
      <PartnerLogos title={PARTNERSHIPS.partnersIntro} logos={PARTNERSHIPS.partnerLogos} />

      <hr className="container-page border-osp-ink/10" />

      {/* Join as partner form */}
      <section className="container-page py-14 md:py-20">
        <SectionTitle align="center" className="mb-12">{PARTNERSHIPS.formTitle}</SectionTitle>

        <form onSubmit={submit} className="max-w-4xl mx-auto card p-7 md:p-10 space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            {PARTNERSHIPS.fields.slice(0, 5).map((f) => (
              <div key={f.name} className="border border-osp-ink/10 rounded-full overflow-hidden focus-within:border-osp-lime-400 transition-colors">
                <input
                  type={f.type === 'textarea' ? 'text' : f.type}
                  name={f.name}
                  placeholder={f.label}
                  value={form[f.name] || ''}
                  onChange={set(f.name)}
                  className="w-full px-6 py-3.5 bg-white text-osp-ink placeholder:text-osp-ink/55 text-sm outline-none"
                  dir="rtl"
                />
              </div>
            ))}
            <div className="border border-osp-ink/10 rounded-full overflow-hidden focus-within:border-osp-lime-400 transition-colors">
              <input
                type="text"
                name={PARTNERSHIPS.fields[5].name}
                placeholder={PARTNERSHIPS.fields[5].label}
                value={form[PARTNERSHIPS.fields[5].name] || ''}
                onChange={set(PARTNERSHIPS.fields[5].name)}
                className="w-full px-6 py-3.5 bg-white text-osp-ink placeholder:text-osp-ink/55 text-sm outline-none"
                dir="rtl"
              />
            </div>
          </div>

          <div className="pt-4">
            <button type="submit" className="btn-green w-full md:w-auto">{PARTNERSHIPS.formCta}</button>
          </div>
        </form>
      </section>
    </>
  )
}
