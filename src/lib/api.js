/* Simple fetch wrapper for the OSP Laravel API. */

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api/v1'

/* Storage base — Laravel serves uploaded files from /storage/...
   The DB stores relative paths like "articles/abc.jpg". */
export const STORAGE_BASE = import.meta.env.VITE_STORAGE_BASE || 'http://localhost:8000/storage'

export function storageUrl(path) {
  if (!path) return ''
  if (/^https?:\/\//.test(path)) return path
  return `${STORAGE_BASE}/${path.replace(/^\/+/, '')}`
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Accept': 'application/json',
      ...(options.body && !(options.body instanceof FormData)
        ? { 'Content-Type': 'application/json' }
        : {}),
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!res.ok) {
    let body = null
    try { body = await res.json() } catch {}
    const err = new Error(body?.message || `Request failed: ${res.status}`)
    err.status = res.status
    err.body = body
    throw err
  }

  if (res.status === 204) return null
  return res.json()
}

export const api = {
  // Articles
  articles:    (params = {}) => request(`/articles?${new URLSearchParams(params)}`),
  article:     (slug)        => request(`/articles/${slug}`),

  // Videos
  videos:      (params = {}) => request(`/videos?${new URLSearchParams(params)}`),
  video:       (slug)        => request(`/videos/${slug}`),

  // News
  news:        (params = {}) => request(`/news?${new URLSearchParams(params)}`),
  newsItem:    (slug)        => request(`/news/${slug}`),

  // Podcasts + Partners (no pagination)
  podcasts:    ()            => request('/podcasts'),
  partners:    ()            => request('/partners'),

  // Submissions
  subscribe:   (data)        => request('/newsletter/subscribe',  { method: 'POST', body: JSON.stringify(data) }),
  requestPartnership: (data) => request('/partnership/requests',  { method: 'POST', body: JSON.stringify(data) }),
  sendMessage: (data)        => request('/contact',               { method: 'POST', body: JSON.stringify(data) }),
}
