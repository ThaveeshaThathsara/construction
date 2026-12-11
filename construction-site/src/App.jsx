// import { useEffect, useRef } from 'react'

// const stages = [
//   { title: 'The Land', text: 'Empty ground. Just mud and possibility.' },
//   { title: 'The Crew Arrives', text: 'Machines roll in and the work begins.' },
//   { title: 'Rising Up', text: 'Floor by floor, the structure takes shape.' },
//   { title: 'Complete', text: 'Your vision, built.' },
// ]

// export default function App() {
//   const videoRef = useRef()

//   useEffect(() => {
//   const v = videoRef.current
//   let target = 0, current = 0, raf, url

//   // load full video as blob so seeking is instant
//   fetch('/construction.mp4')
//     .then(r => r.blob())
//     .then(b => {
//       url = URL.createObjectURL(b)
//       v.src = url
//       v.load()
//     })

//   const onScroll = () => {
//     const max = document.body.scrollHeight - window.innerHeight
//     target = Math.min(1, Math.max(0, window.scrollY / max))
//   }

//   const tick = () => {
//     current += (target - current) * 0.1
//     if (v.duration && !v.seeking) {
//       const t = current * v.duration
//       if (Math.abs(v.currentTime - t) > 0.03) v.currentTime = t
//     }
//     raf = requestAnimationFrame(tick)
//   }

//   window.addEventListener('scroll', onScroll, { passive: true })
//   tick()
//   return () => {
//     window.removeEventListener('scroll', onScroll)
//     cancelAnimationFrame(raf)
//     if (url) URL.revokeObjectURL(url)
//   }
// }, [])

//   return (
//     <div style={{ height: '500vh', position: 'relative', margin: 0 }}>
//       <video
//         ref={videoRef}
//         // src="/construction.mp4"
//         muted
//         playsInline
//         preload="auto"
//         style={{
//           position: 'fixed', inset: 0, width: '100%', height: '100%',
//           objectFit: 'cover',
//         }}
//       />
//       {stages.map((s, i) => (
//         <div
//           key={s.title}
//           style={{
//             position: 'absolute',
//             top: `${i * 120 + 40}vh`,
//             left: '8vw',
//             color: 'white',
//             textShadow: '0 2px 12px rgba(0,0,0,0.7)',
//             fontFamily: 'sans-serif',
//             maxWidth: '420px',
//             zIndex: 1,
//           }}
//         >
//           <h1 style={{ fontSize: '3rem', margin: 0 }}>{s.title}</h1>
//           <p style={{ fontSize: '1.2rem' }}>{s.text}</p>
//         </div>
//       ))}
//     </div>
//   )
// }


import { useEffect, useRef, useState } from 'react'
import './App.css'

// Change these to the client's real details
const COMPANY = 'Pillar Construction'
const PHONE = '+94 77 000 0000'
const EMAIL = 'hello@pillarconstruction.lk'
const ADDRESS = 'No. 00, Main Street, Colombo'
const VIDEO = '/construction.mp4' // change to '/site.mp4' if you made the smaller file

const stages = [
  {
    title: 'It starts with the land',
    text: 'Every project begins with a careful look at the ground. We survey the site, test the soil and plan the foundations, so what we build stands firm for decades.',
  },
  {
    title: 'Our crew gets to work',
    text: 'Once the plans are approved, our engineers, site supervisors and skilled workers move in. Heavy machinery clears and levels the site, and you get regular updates from day one.',
  },
  {
    title: 'The structure rises',
    text: 'Floor by floor, the frame takes shape. We use quality-tested materials and check every stage against your drawings, so there are no surprises when the walls go up.',
  },
  {
    title: 'Handed over, ready to use',
    text: 'We finish every detail, clean the site and walk you through the building before handing over the keys. Your vision, built on time and built to last.',
  },
]

const services = [
  { title: 'Residential homes', text: 'Single and two-storey houses designed around how your family lives.' },
  { title: 'Commercial buildings', text: 'Shops, offices and warehouses built to code and ready for business.' },
  { title: 'Renovations and extensions', text: 'Add a floor, open up a layout or bring an older building up to date.' },
]

const links = [
  { href: '#process', label: 'Our process' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export default function App() {
  const videoRef = useRef()
  const storyRef = useRef()
  const [loading, setLoading] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    let target = 0, current = 0, raf, url

    fetch(VIDEO)
      .then(r => r.blob())
      .then(b => {
        url = URL.createObjectURL(b)
        v.src = url
        v.load()
        setLoading(false)
      })
      .catch(() => setLoading(false))

    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      // progress only inside the story section, so the footer doesn't break the scrub
      const r = storyRef.current.getBoundingClientRect()
      const max = r.height - window.innerHeight
      target = Math.min(1, Math.max(0, -r.top / max))
    }

    const tick = () => {
      current += (target - current) * 0.1
      if (v.duration && !v.seeking) {
        const t = current * v.duration
        if (Math.abs(v.currentTime - t) > 0.03) v.currentTime = t
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    tick()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
      if (url) URL.revokeObjectURL(url)
    }
  }, [])

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
        <a href="#top" className="nav__logo">
          <span className="nav__mark" aria-hidden="true" />
          {COMPANY}
        </a>
        <button
          className="nav__toggle"
          aria-expanded={menuOpen}
          aria-label="Open menu"
          onClick={() => setMenuOpen(o => !o)}
        >
          <span /><span />
        </button>
        <nav className={`nav__links ${menuOpen ? 'is-open' : ''}`}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
          ))}
          <a href="#contact" className="btn" onClick={() => setMenuOpen(false)}>Get a quote</a>
        </nav>
      </header>

      <main id="top">
        <section className="story" id="process" ref={storyRef}>
          <div className="story__stage">
            <video ref={videoRef} muted playsInline preload="auto" className="story__video" />
            <div className="story__shade" />
            {loading && <p className="story__loading">Loading video…</p>}
          </div>

          <div className="story__intro">
            <h1>We build it right, from the ground up.</h1>
            <p>Scroll to watch a project come to life.</p>
          </div>

          {stages.map((s, i) => (
            <article
              key={s.title}
              className={`stage ${i % 2 ? 'stage--right' : ''}`}
              style={{ top: `${(i + 1) * 140}vh` }}
            >
              <span className="stage__num">{String(i + 1).padStart(2, '0')}</span>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </article>
          ))}
        </section>

        <section className="services" id="services">
          <h2>What we build</h2>
          <ul>
            {services.map(s => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="cta" id="contact">
          <h2>Have a project in mind?</h2>
          <p>Tell us what you want to build. We'll visit the site and send you a clear, itemised quote.</p>
          <div className="cta__actions">
            <a className="btn" href={`tel:${PHONE.replace(/\s/g, '')}`}>Call {PHONE}</a>
            <a className="btn btn--ghost" href={`mailto:${EMAIL}`}>Email us</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__brand">
          <a href="#top" className="nav__logo">
            <span className="nav__mark" aria-hidden="true" />
            {COMPANY}
          </a>
          <p>Homes, commercial buildings and renovations, built with care and delivered on time.</p>
        </div>
        <div>
          <h4>Explore</h4>
          {links.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span>{ADDRESS}</span>
        </div>
        <p className="footer__legal">© {new Date().getFullYear()} {COMPANY}. All rights reserved.</p>
      </footer>
    </>
  )
}