import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FiArrowRight, FiEye, FiUser } from 'react-icons/fi'
import { api, storageUrl } from '../lib/api'

export default function ArticleDetail() {
  const { slug } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)
    api.article(slug)
      .then((res) => { if (alive) setArticle(res) })
      .catch((e)  => { if (alive) setError(e.status === 404 ? 'المقال غير موجود' : e.message) })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [slug])

  if (loading) {
    return <div className="container-page py-32 text-center text-osp-ink/60">جارٍ التحميل…</div>
  }
  if (error) {
    return (
      <div className="container-page py-32 text-center">
        <p className="text-red-600 mb-6">{error}</p>
        <Link to="/articles" className="btn-outline">عودة للمقالات</Link>
      </div>
    )
  }
  if (!article) return null

  const publishedDate = article.published_at
    ? new Date(article.published_at).toLocaleDateString('ar-SA', {
        year: 'numeric', month: 'long', day: 'numeric',
      })
    : null

  return (
    <article className="bg-white">
      {/* Cover */}
      {article.cover_image && (
        <div className="w-full h-64 md:h-[420px] overflow-hidden">
          <img
            src={storageUrl(article.cover_image)}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="container-page py-10 md:py-14 max-w-4xl">
        {article.category && (
          <span className="pill-tag mb-4 inline-block">{article.category}</span>
        )}

        <h1 className="font-kufi font-bold text-3xl md:text-4xl lg:text-5xl text-osp-green-800 mb-5 leading-tight text-right">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center gap-5 text-xs md:text-sm text-osp-ink/60 mb-8 border-b border-osp-ink/10 pb-5">
          {article.author && (
            <span className="inline-flex items-center gap-2">
              <FiUser /> {article.author}
            </span>
          )}
          {publishedDate && <span>{publishedDate}</span>}
          {typeof article.views === 'number' && (
            <span className="inline-flex items-center gap-2">
              <FiEye /> {article.views} مشاهدة
            </span>
          )}
        </div>

        {article.excerpt && (
          <p className="text-lg text-osp-ink/85 font-medium leading-loose mb-8 text-right">
            {article.excerpt}
          </p>
        )}

        <div
          className="article-body prose-osp text-osp-ink/85 leading-loose text-right"
          dangerouslySetInnerHTML={{ __html: article.body || '' }}
        />

        <div className="mt-12 pt-6 border-t border-osp-ink/10">
          <Link to="/articles" className="inline-flex items-center gap-2 text-osp-green-800 font-bold hover:text-osp-lime-500 transition-colors">
            <FiArrowRight />
            عودة لجميع المقالات
          </Link>
        </div>
      </div>
    </article>
  )
}
