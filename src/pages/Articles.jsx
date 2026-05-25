import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import PageHero from '../components/ui/PageHero'
import SectionTitle from '../components/ui/SectionTitle'
import { api, storageUrl } from '../lib/api'

export default function Articles() {
  const [data, setData]   = useState({ data: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let alive = true
    api.articles({ per_page: 12 })
      .then((res) => { if (alive) setData(res) })
      .catch((e)  => { if (alive) setError(e.message) })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [])

  return (
    <>
      <PageHero title="المقالات" bg="/images/hero-riyadh.png" />

      <section className="container-page py-14 md:py-20">
        <SectionTitle align="center" className="mb-12">آخر المقالات</SectionTitle>

        {loading && (
          <div className="text-center text-osp-ink/60 py-20">جارٍ التحميل…</div>
        )}

        {error && !loading && (
          <div className="text-center text-red-600 py-20">
            تعذّر تحميل المقالات: {error}
          </div>
        )}

        {!loading && !error && data.data.length === 0 && (
          <div className="text-center text-osp-ink/60 py-20">
            لا توجد مقالات منشورة حالياً.
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.data.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      </section>
    </>
  )
}

function ArticleCard({ article }) {
  return (
    <Link
      to={`/articles/${article.slug}`}
      className="card group block overflow-hidden"
    >
      <div className="aspect-video overflow-hidden bg-osp-cream">
        {article.cover_image ? (
          <img
            src={storageUrl(article.cover_image)}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-osp-ink/30 font-kufi text-lg">
            مقال
          </div>
        )}
      </div>
      <div className="p-5 text-right">
        {article.category && (
          <span className="pill-tag mb-2 inline-block">{article.category}</span>
        )}
        <h3 className="font-kufi font-bold text-lg text-osp-green-800 mb-2 leading-snug">
          {article.title}
        </h3>
        {article.excerpt && (
          <p className="text-osp-ink/70 text-sm leading-relaxed mb-3 line-clamp-3">
            {article.excerpt}
          </p>
        )}
        <span className="inline-flex items-center gap-2 text-xs text-osp-green-800 font-bold mt-2">
          اقرأ المزيد <FiArrowLeft />
        </span>
      </div>
    </Link>
  )
}
