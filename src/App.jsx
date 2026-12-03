import { useEffect, useState } from 'react'
import { useContent, PhoneLink } from './data/ContentContext.jsx'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import renderRoute from './router/renderRoute.jsx'
import pageTitle from './router/pageTitle.js'
import { useMotion, useReveal } from './hooks/useMotion.jsx'
import useScrollEffects from './hooks/useScrollEffects.js'
function routeFromPath() { return window.location.pathname.replace(/\/+$/, '') || '/' }
const STATIC_PREFIXES = ['/api/', '/assets/', '/images/', '/fonts/']
export default function App() {
  const {online}=useContent()
  const [route, setRoute] = useState(routeFromPath)
  const [menuOpen, setMenuOpen] = useState(false)
  const [motion] = useMotion()
  useReveal(route, motion)
  useScrollEffects(route, motion)
  useEffect(() => {
    const onPop = () => { setRoute(routeFromPath()); setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }) }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const go = path => {
    if (routeFromPath() === path) { window.scrollTo({ top: 0, behavior: motion ? 'smooth' : 'instant' }); setMenuOpen(false); return }
    window.history.pushState(null, '', path); setRoute(path); setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'instant' })
  }
  useEffect(() => {
    const onClick = e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest && e.target.closest('a[href]')
      if (!a || a.target || a.hasAttribute('download')) return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin || STATIC_PREFIXES.some(x => url.pathname.startsWith(x)) || a.getAttribute('href').startsWith('#')) return
      e.preventDefault(); go(url.pathname.replace(/\/+$/, '') || '/')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  })
  useEffect(() => {
    document.title = pageTitle(route)
    const frame = requestAnimationFrame(() => { if (route !== '/') document.getElementById('main-content')?.focus({ preventScroll: true }) })
    return () => cancelAnimationFrame(frame)
  }, [route])
  const navigate = go
  return <div className="site-shell">
    <div className="reading-progress" aria-hidden="true"/>
    <a href="#main-content" className="skip-link" onClick={e => { e.preventDefault(); document.getElementById('main-content')?.focus() }}>Skip to content</a>
    <Header navigate={navigate} route={route} menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
    {online===false && route!=='/dashboard' && <div className="content-offline" role="status">Latest updates are unavailable. Preview details are shown; please confirm prices and times with admissions.</div>}
    {route!=='/dashboard' && <div className="site-contact-bar"><div className="container"><span>{['/exam-registration','/mock-partial-registration','/facilities/registration-corner','/facilities/mock-test'].includes(route) ? 'Registration' : 'Admissions'}</span><PhoneLink/></div></div>}
    <main id="main-content" tabIndex="-1" key={route} className="route-content">{renderRoute(route, navigate)}</main>
    <Footer navigate={navigate}/>
  </div>
}
