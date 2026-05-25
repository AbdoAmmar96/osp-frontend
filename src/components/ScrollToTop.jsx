import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/* Scrolls the page back to the top whenever the route path changes.
   Mount this once inside the Router (e.g. in App or Layout). */
export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}
