import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'

import Home           from './pages/Home'
import About          from './pages/About'
import Vision         from './pages/Vision'
import Impact         from './pages/Impact'
import Projects       from './pages/Projects'
import Media          from './pages/Media'
import Partnerships   from './pages/Partnerships'
import News           from './pages/News'
import Articles       from './pages/Articles'
import ArticleDetail  from './pages/ArticleDetail'
import Videos         from './pages/Videos'
import Podcasts       from './pages/Podcasts'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/"                  element={<Home />} />
        <Route path="/about"             element={<About />} />
        <Route path="/vision"            element={<Vision />} />
        <Route path="/impact"            element={<Impact />} />
        <Route path="/projects"          element={<Projects />} />
        <Route path="/media"             element={<Media />} />
        <Route path="/partnerships"      element={<Partnerships />} />
        <Route path="/news"              element={<News />} />
        <Route path="/articles"          element={<Articles />} />
        <Route path="/articles/:slug"    element={<ArticleDetail />} />
        <Route path="/videos"            element={<Videos />} />
        <Route path="/podcasts"          element={<Podcasts />} />
        <Route path="*"                  element={<Home />} />
      </Route>
    </Routes>
  )
}
