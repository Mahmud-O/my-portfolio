import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Intro from './components/Intro'
import ProgressBar from './components/ProgressBar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { logo, scenes, socials } from './data'

gsap.registerPlugin(ScrollTrigger)

/**
 * Motion-portfolio: the site plays like a motion-graphics video.
 * Intro sequence → scroll-driven scenes → credits roll.
 * No scroll trapping anywhere; every scene scrolls past with a normal swipe.
 */
export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const [scene, setScene] = useState(scenes[0].label)

  // Track the current scene for the video-player progress bar.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const found = scenes.find((s) => s.id === entry.target.id)
            if (found) setScene(found.label)
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    scenes.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Recalculate ScrollTrigger positions once remote images and webfonts have
  // landed — trigger positions measured before they load can be stale on a
  // real network. (ScrollTrigger also refreshes on window load by itself;
  // this covers the fonts case too.)
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh).catch(() => {})
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <div className="min-h-svh bg-[#050505] text-zinc-100 antialiased">
      <Intro onDone={() => setIntroDone(true)} />
      <ProgressBar scene={scene} />

      {/* Minimal top nav — sits under the progress bar */}
      <header className="fixed inset-x-0 top-[30px] z-[80] px-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <a
            href="#intro"
            className="group flex items-center gap-2.5 font-mono text-sm font-bold tracking-widest text-white transition-transform duration-300 hover:scale-[1.03]"
            aria-label="Mahmoud Osama — back to intro"
          >
            <img
              src={logo.navbar}
              alt="Mahmoud Osama logo"
              width={256}
              height={256}
              className="h-9 w-9 overflow-hidden object-contain drop-shadow-[0_2px_8px_rgba(220,38,38,0.35)]"
              draggable={false}
            />
            <span className="hidden sm:inline">MAHMOUD.OSAMA</span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-6 font-mono text-xs tracking-widest text-zinc-400 uppercase md:flex">
            <a href="#work" className="transition hover:text-white">Work</a>
            <a href="#journey" className="transition hover:text-white">Journey</a>
            <a href="#services" className="transition hover:text-white">Services</a>
            <a
              href="#contact"
              className="rounded-full bg-white px-4 py-2 font-semibold text-black transition hover:bg-[#dc2626] hover:text-white"
            >
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-white px-4 py-2 font-mono text-xs font-semibold text-black md:hidden"
          >
            Contact
          </a>
        </div>
      </header>

      <main>
        <Hero introDone={introDone} />
        <About />
        <Projects />
        <Experience />
        <Services />
        <Contact />
      </main>
      <Footer />
      <a
        href={`mailto:${socials.email}`}
        className="sr-only"
      >
        Email Mahmoud Osama
      </a>
    </div>
  )
}
