import { useEffect, useState } from 'react'
export function useMotion() {
  const [motion, setMotion] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
    try { localStorage.removeItem('hexas-motion') } catch {}
    window.dispatchEvent(new Event('hexas-motion-change'))
  }, [motion])
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = e => { if (e.matches) setMotion(false) }
    query.addEventListener('change', change)
    return () => query.removeEventListener('change', change)
  }, [])
  return [motion, setMotion]
}
export function useReveal(route, motion) {
  useEffect(() => {
    if (!motion) return
    const elements = document.querySelectorAll('main .reveal, main .section-heading, main .course-card-grid > article, main .facility-grid > button, main .care-points > article, main .reason-grid > article, main .partner-grid > article, main .record-grid > article, main .process-grid li, main .essential-grid > article')
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.08, rootMargin: '0px 0px -25px 0px' })
    elements.forEach((el, i) => { el.classList.add('will-reveal'); el.style.setProperty('--reveal-delay', `${(i % 3) * 110}ms`); observer.observe(el) })
    return () => { observer.disconnect(); elements.forEach(el => el.classList.remove('will-reveal')) }
  }, [route, motion])
}
