import React from 'react'
import { PROJECTS } from '../data/content'
import PageHero from '../components/ui/PageHero'
import SectionTitle from '../components/ui/SectionTitle'

export default function Projects() {
  return (
    <>
      <PageHero title={PROJECTS.hero.title} bg="/images/hero-riyadh.png" />

      {/* Projects */}
      <section className="container-page py-14 md:py-20">
        <SectionTitle className="mb-6">{PROJECTS.projectsTitle}</SectionTitle>
        <p className="text-right max-w-4xl text-osp-ink/75 leading-loose mb-12">
          {PROJECTS.projectsIntro}
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.projectsGrid.map((p, i) => (
            <article key={i} className="card group">
              <div className="overflow-hidden">
                <img src={p.img} alt="" className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5 text-right">
                <h3 className="font-kufi font-bold text-xl text-osp-green-800 mb-2">{p.title}</h3>
                <p className="text-osp-ink/75 text-sm leading-relaxed">{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Initiatives */}
      <section className="container-page py-14 md:py-20">
        <SectionTitle className="mb-12">{PROJECTS.initTitle}</SectionTitle>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left column: slogan + intro */}
          <div className="text-right md:sticky md:top-28">
            <h3 className="font-kufi font-bold text-3xl md:text-4xl text-osp-green-800 mb-6">
              {PROJECTS.initSlogan}
            </h3>
            <p className="text-osp-ink/80 leading-loose text-sm md:text-base">
              {PROJECTS.initIntro}
            </p>
          </div>

          {/* Right column: timeline list with dots */}
          <ol className="relative border-s-2 border-osp-lime-300/60 ps-6 space-y-10">
            {PROJECTS.initiatives.map((it, i) => (
              <li key={i} className="relative">
                <span className="absolute -start-[34px] top-2 w-4 h-4 rounded-full bg-white border-2 border-osp-lime-400" />
                <div className="text-right">
                  <span className="pill-tag mb-2 inline-block">{it.tag}</span>
                  <h4 className="font-kufi font-bold text-xl text-osp-green-800 my-2">{it.title}</h4>
                  <img src={it.img} alt="" className="rounded-2xl w-full h-56 object-cover my-3" />
                  <p className="text-osp-ink/75 text-sm leading-relaxed">{it.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
