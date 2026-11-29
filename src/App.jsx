import { useEffect, useRef, useState } from 'react'
import { profile, stats, skills, ticker, jobs, projects, education, certs } from './data'
import useSiteEffects from './useSiteEffects'

const floats = [
  { t: '+', s: { left: '6%', top: '18%' } },
  { c: 'ring', s: { left: '44%', top: '10%', animationDuration: '12s' } },
  { c: 'sq', s: { right: '8%', top: '46%', animationDuration: '10s', animationDelay: '-3s' } },
  { t: '+', s: { left: '12%', top: '70%', animationDuration: '11s', animationDelay: '-5s' } },
  { c: 'ring', s: { right: '18%', bottom: '12%', animationDelay: '-2s' } },
  { c: 'sq', s: { left: '52%', bottom: '8%', background: 'var(--pink)', animationDuration: '13s' } },
]

function Background() {
  return (
    <div className="bg" id="bg" aria-hidden="true">
      <i className="orb o1" /><i className="orb o2" /><i className="orb o3" />
      {floats.map((f, i) => <i key={i} className={`fl ${f.c || ''}`} style={f.s}>{f.t}</i>)}
    </div>
  )
}

const Split = ({ text, offset = 0, className = '' }) => (
  <span className={`l split ${className}`} aria-label={text}>
    {[...text].map((c, i) => <span key={i} aria-hidden="true" style={{ '--i': i + offset }}>{c}</span>)}
  </span>
)

function Counter({ to }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const f = t => {
        const k = Math.min(1, (t - t0) / 1200)
        setN(Math.round(to * (1 - (1 - k) ** 3)))
        if (k < 1) requestAnimationFrame(f)
      }
      requestAnimationFrame(f)
    })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [to])
  return <b ref={ref}>{n}</b>
}

// Drop your picture at public/photo.jpg. Until then, tapping the frame previews a photo in your own browser.
function Photo() {
  const [src, setSrc] = useState(() => {
    try { return localStorage.getItem('pic') || `${import.meta.env.BASE_URL}photo.jpg` } catch { return `${import.meta.env.BASE_URL}photo.jpg` }
  })
  const file = useRef(null)
  const pick = e => {
    const f = e.target.files[0]
    if (!f) return
    const fr = new FileReader()
    fr.onload = () => {
      const i = new Image()
      i.onload = () => {
        const k = Math.min(1, 900 / Math.max(i.width, i.height))
        const c = document.createElement('canvas')
        c.width = i.width * k; c.height = i.height * k
        c.getContext('2d').drawImage(i, 0, 0, c.width, c.height)
        const d = c.toDataURL('image/jpeg', 0.85)
        setSrc(d)
        try { localStorage.setItem('pic', d) } catch {}
      }
      i.src = fr.result
    }
    fr.readAsDataURL(f)
  }
  const open = () => !src && file.current.click()
  return (
    <div className="pic">
      <svg className="badge" viewBox="0 0 120 120" aria-hidden="true">
        <defs><path id="c" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
        <circle cx="60" cy="60" r="58" fill="#FFE45E" stroke="#1E1146" strokeWidth="3" />
        <text fontSize="12.5" fontWeight="700" fill="#1E1146" fontFamily="DM Sans,sans-serif">
          <textPath href="#c" textLength="270" lengthAdjust="spacing">react • node • ship it • react • node • ship it • </textPath>
        </text>
        <text x="60" y="70" textAnchor="middle" fontSize="30" fill="#1E1146">★</text>
      </svg>
      <div className="pf" role={src ? undefined : 'button'} tabIndex={src ? -1 : 0} aria-label={src ? undefined : 'Add a photo'}
        onClick={open} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open())}>
        {src
          ? <img src={src} alt={`Portrait of ${profile.first} ${profile.last}`} onError={() => setSrc(null)} />
          : <div className="ph"><b>TS</b><span>Tap to add your photo</span></div>}
      </div>
      <input ref={file} type="file" accept="image/*" hidden onChange={pick} />
    </div>
  )
}

function toggleTheme() {
  const r = document.documentElement
  const dark = (r.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark'
  r.dataset.theme = dark ? 'light' : 'dark'
}

export default function App() {
  useSiteEffects()
  return (
    <>
      <Background />
      <div className="w">
        <nav className="nav">
          <b style={{ font: "800 1.3rem 'Bricolage Grotesque',sans-serif" }}>ts.</b>
          <div>
            {['about', 'skills', 'work', 'projects', 'contact'].map(s => (
              <a key={s} className="pill" href={`#${s}`}>{s[0].toUpperCase() + s.slice(1)}</a>
            ))}
          </div>
        </nav>
        <header className="hero" id="top">
          <Photo />
          <h1><Split text={profile.first} /><Split text={profile.last} offset={10} className="l2" /></h1>
          <p>{profile.intro}</p>
          <div className="row">
            {profile.stickers.map(([t, bg]) => <span key={t} className="st" style={{ background: bg }}>{t}</span>)}
          </div>
        </header>
      </div>

      <div className="band" aria-hidden="true">
        <div className="track">{[...ticker, ...ticker].map((x, i) => <span key={i}>{x}</span>)}</div>
      </div>

      <section id="about"><div className="w two">
        <div className="card rv">
          <h2 style={{ fontSize: 'clamp(2rem,5vw,3rem)' }}>The short version</h2>
          {profile.about.map((p, i) => <p key={i} style={i ? { marginTop: 12 } : undefined}>{p}</p>)}
        </div>
        <div className="tiles rv">
          {stats.map(([n, label, bg]) => <div key={label} className="tile" style={{ background: bg }}><Counter to={n} />{label}</div>)}
        </div>
      </div></section>

      <section id="skills"><div className="w"><h2>Stack</h2>
        <div className="grid">
          {Object.entries(skills).map(([k, v]) => (
            <div key={k} className="card rv"><h3>{k}</h3>{v.map(x => <span key={x} className="chip">{x}</span>)}</div>
          ))}
        </div>
      </div></section>

      <section id="work"><div className="w"><h2>Where I’ve worked</h2>
        <div className="tl">
          {jobs.map(j => (
            <div key={j.title} className="it card rv">
              <h3>{j.title}</h3><div className="meta">{j.meta}</div>
              <ul>{j.bullets.map(b => <li key={b}>{b}</li>)}</ul>
              {j.more && <details><summary>More</summary><ul>{j.more.map(b => <li key={b}>{b}</li>)}</ul></details>}
            </div>
          ))}
        </div>
      </div></section>

      <section id="projects"><div className="w"><h2>Things I built</h2>
        <div className="grid rv">
          {projects.map(p => (
            <article key={p.title} className="card tilt">
              <span className="tag" style={{ background: p.bg }}>{p.tag}</span>
              <h3>{p.title}</h3><p>{p.text}</p>
              {p.chips.map(c => <span key={c} className="chip">{c}</span>)}
            </article>
          ))}
        </div>
      </div></section>

      <section id="edu"><div className="w"><h2>Learning</h2>
        <div className="grid rv">
          {education.map(e => <div key={e.title} className="card"><h3>{e.title}</h3><p>{e.school}</p><div className="meta">{e.meta}</div></div>)}
          <div className="card"><h3>Certs and badges</h3>{certs.map(c => <span key={c} className="chip">{c}</span>)}</div>
        </div>
      </div></section>

      <section id="contact"><div className="w"><div className="cta rv">
        <h2>Got a project, a bug, or a role in mind?</h2>
        <div className="row">
          <a className="pill btn" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="pill" href={`tel:${profile.phone}`}>{profile.phoneLabel}</a>
          <a className="pill" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div></div></section>

      <footer>Made with coffee and too many open tabs.</footer>
      <button className="pill tg" onClick={toggleTheme} aria-label="Toggle light and dark theme">◐ Theme</button>
    </>
  )
}
