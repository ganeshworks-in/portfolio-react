import { useEffect } from 'react'

// Scroll reveals, cursor glow, hero parallax, scroll-linked badge and timeline,
// magnetic buttons and card tilt. Everything is cleaned up on unmount.
export default function useSiteEffects() {
  useEffect(() => {
    const $ = s => document.querySelector(s)
    const $$ = s => [...document.querySelectorAll(s)]
    const off = []
    const on = (t, e, f, o) => { t.addEventListener(e, f, o); off.push(() => t.removeEventListener(e, f, o)) }

    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return
      const t = e.target
      t.classList.add('in')
      setTimeout(() => (t.style.transitionDelay = '0s'), 1500)
      io.unobserve(t)
    }), { threshold: 0.12 })
    $$('.rv').forEach(x => io.observe(x))

    const hero = $('#top'), bg = $('#bg'), badge = $('.badge'), tl = $('.tl')
    on(hero, 'pointermove', e => {
      hero.style.setProperty('--mx', (e.clientX / innerWidth - 0.5) * 2)
      hero.style.setProperty('--my', (e.clientY / innerHeight - 0.5) * 2)
    })
    on(window, 'pointermove', e => {
      bg.style.setProperty('--cx', e.clientX + 'px')
      bg.style.setProperty('--cy', e.clientY + 'px')
    })
    const onScroll = () => {
      badge.style.transform = `rotate(${scrollY * 0.25}deg)`
      const b = tl.getBoundingClientRect()
      tl.style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * 0.6 - b.top) / b.height)))
    }
    on(window, 'scroll', onScroll, { passive: true })
    onScroll()

    $$('.nav .pill,.cta .pill').forEach(b => {
      on(b, 'pointermove', e => {
        const q = b.getBoundingClientRect()
        b.style.transform = `translate(${(e.clientX - q.left - q.width / 2) * 0.25}px,${(e.clientY - q.top - q.height / 2) * 0.35}px)`
      })
      on(b, 'pointerleave', () => (b.style.transform = ''))
    })
    $$('.tilt').forEach(c => {
      on(c, 'pointermove', e => {
        const b = c.getBoundingClientRect()
        const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5
        c.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`
      })
      on(c, 'pointerleave', () => (c.style.transform = ''))
    })

    return () => { io.disconnect(); off.forEach(f => f()) }
  }, [])
}
