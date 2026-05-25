import React from 'react'
import { Link } from 'react-router-dom'
import { NEWS } from '../data/content'
import PageHero  from '../components/ui/PageHero'
import SectionTitle from '../components/ui/SectionTitle'

const SmallNewsRow = ({ item }) => (
  <article className="flex gap-4 items-center border-b border-osp-ink/10 pb-4">
    <div className="flex-1 text-right">
      <h4 className="font-kufi font-bold text-base text-osp-green-800 mb-1">{item.tag}</h4>
      <p className="text-osp-ink/70 text-xs leading-relaxed mb-2">{item.title}</p>
      <Link to="/articles" className="inline-block text-[10px] text-osp-ink/70 border border-osp-ink/20 rounded-full px-3 py-1 hover:border-osp-lime-400">
        {NEWS.readMoreCta}
      </Link>
    </div>
    <img src={item.img} alt="" className="w-28 h-20 object-cover rounded-lg shrink-0" />
  </article>
)

const EventCard = ({ item }) => (
  <article className="card group">
    <img src={item.img} alt="" className="w-full h-44 object-cover" />
    <div className="p-4 text-right">
      <span className="pill-tag mb-2 inline-block">{item.tag}</span>
      <p className="text-osp-ink/85 text-sm leading-relaxed mb-3">{item.title}</p>
      <Link to="/articles" className="inline-block text-[11px] text-osp-ink/70 border border-osp-ink/20 rounded-full px-3 py-1 hover:border-osp-lime-400">
        {NEWS.readMoreCta}
      </Link>
    </div>
  </article>
)

const PressCard = ({ item }) => (
  <article className="card group">
    <img src={item.img} alt="" className="w-full h-44 object-cover" />
    <div className="p-4 text-right">
      <span className="pill-tag mb-2 inline-block">{item.tag}</span>
      <p className="text-osp-ink/85 text-sm leading-relaxed mb-3">{item.title}</p>
      <Link to="/articles" className="inline-block text-[11px] text-osp-ink/70 border border-osp-ink/20 rounded-full px-3 py-1 hover:border-osp-lime-400">
        قراءة البيان
      </Link>
    </div>
  </article>
)

export default function News() {
  return (
    <>
      <PageHero title={NEWS.hero.title} bg="/images/hero-riyadh.png" />

      {/* Top news block: featured (left) + 3 small rows (right) */}
      <section className="container-page py-14 md:py-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-kufi font-bold text-3xl md:text-4xl text-osp-ink">{NEWS.newsTitle}</h2>
          <Link to="/articles" className="btn-lime !py-2 !px-5 !text-xs">{NEWS.showAllCta}</Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {/* Featured (LEFT in RTL = end) */}
          <article className="card overflow-hidden">
            <img src={NEWS.featured.img} alt={NEWS.featured.title} className="w-full h-72 md:h-80 object-cover" />
            <div className="p-6 text-right">
              <h3 className="font-kufi font-bold text-2xl text-osp-green-800 mb-3">{NEWS.featured.title}</h3>
              <p className="text-osp-ink/80 text-sm leading-loose mb-5">{NEWS.featured.body}</p>
              <Link to="/articles" className="btn-lime !py-2 !px-6 !text-xs">{NEWS.featured.cta}</Link>
            </div>
          </article>

          {/* Side list */}
          <div className="space-y-5">
            {NEWS.list.slice(0, 4).map((n, i) => (
              <SmallNewsRow key={i} item={n} />
            ))}
          </div>
        </div>
      </section>

      <hr className="container-page border-osp-ink/10" />

      {/* Events */}
      <section className="container-page py-14 md:py-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-kufi font-bold text-3xl md:text-4xl text-osp-ink">{NEWS.eventsTitle}</h2>
          <Link to="/articles" className="btn-lime !py-2 !px-5 !text-xs">{NEWS.showAllCta}</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {NEWS.events.map((e, i) => <EventCard key={i} item={e} />)}
        </div>
      </section>

      <hr className="container-page border-osp-ink/10" />

      {/* Press releases */}
      <section className="container-page py-14 md:py-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-kufi font-bold text-3xl md:text-4xl text-osp-ink">{NEWS.pressTitle}</h2>
          <Link to="/articles" className="btn-lime !py-2 !px-5 !text-xs">{NEWS.showAllCta}</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {NEWS.press.map((p, i) => <PressCard key={i} item={p} />)}
        </div>
      </section>
    </>
  )
}
