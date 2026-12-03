import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { portraits, socials } from '../data'
import { scrubTween } from '../lib/motion'

const FIRST = 'MAHMOUD'
const LAST = 'OSAMA'

/** Scene 01 — the hero plays like the opening title sequence. */
export default function Hero({ introDone }: { introDone: boolean }) {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!introDone) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-letter', {
        yPercent: 110,
        opacity: 0,
        duration: 0.8,
        ease: 'power4.out',
        stagger: 0.04,
        delay: 0.1,
      })
      gsap.from('.hero-fade', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        delay: 0.55,
      })
      scrubTween('.hero-portrait', { yPercent: 12 }, rootRef.current!, 'top top', 'bottom top')
      scrubTween('.hero-title', { yPercent: -14, opacity: 0.25 }, rootRef.current!, 'top top', 'bottom top')
    }, rootRef)
    return () => ctx.revert()
  }, [introDone])

  const letters = (word: string, accent: boolean) => (
    <span className="block overflow-hidden pb-1">
      {word.split('').map((ch, i) => (
        <span
          key={i}
          className={`hero-letter inline-block will-change-transform ${accent ? 'text-[#dc2626]' : ''}`}
        >
          {ch}
        </span>
      ))}
    </span>
  )

  return (
    <section
      id="intro"
      ref={rootRef}
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-5 pt-28 pb-16 sm:px-8"
      aria-label="Introduction"
    >
      {/* Giant background word, scrubbed like a title card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[26vw] leading-none font-bold tracking-tighter whitespace-nowrap text-white/[0.04] select-none"
      >
        PORTFOLIO
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="hero-title">
          <p className="hero-fade mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-[#ef4444] uppercase">
            <span className="inline-block h-px w-8 bg-[#dc2626]" aria-hidden="true" />
            Scene 01 · Intro — Cairo, Egypt
          </p>
          <h1 className="text-[16vw] leading-[0.95] font-bold tracking-tight text-white sm:text-8xl lg:text-[6.5rem]">
            {letters(FIRST, false)}
            {letters(LAST, true)}
          </h1>
          <p className="hero-fade mt-6 max-w-xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
            I build <span className="text-white font-semibold">fast, modern websites
            and web apps</span> that bring in clients — not just pretty pages.
          </p>
          <p className="hero-fade mt-3 font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase">
            Full-Stack Developer · MERN Stack · Next.js · React
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#dc2626] px-6 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.04] hover:bg-[#ef4444] hover:shadow-[0_10px_30px_rgba(220,38,38,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef4444]"
            >
              <span aria-hidden="true">▶</span> Watch my work
            </a>
            <a
              href={socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.04] hover:border-white hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Hire me on WhatsApp
            </a>
          </div>
          <div className="hero-fade mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-zinc-400">
            <a className="underline-offset-4 hover:text-white hover:underline" href={socials.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a className="underline-offset-4 hover:text-white hover:underline" href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="underline-offset-4 hover:text-white hover:underline" href={`mailto:${socials.email}`}>{socials.email}</a>
          </div>
        </div>

        <div className="hero-portrait relative mx-auto w-full max-w-sm will-change-transform">
          <div className="overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_60px_rgba(220,38,38,0.15)]">
            <img
              src={portraits.hero}
              alt="Mahmoud Osama, Full-Stack Developer"
              width={551}
              height={560}
              className="h-auto w-full object-cover"
              fetchPriority="high"
            />
          </div>
          <p className="hero-fade mt-3 text-center font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase">
            Mahmoud Osama · Est. 2021
          </p>
        </div>
      </div>

      <a
        href="#about"
        className="hero-fade absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase transition hover:text-white sm:flex"
      >
        Scroll to play
        <span aria-hidden="true" className="text-base leading-none">↓</span>
      </a>
    </section>
  )
}
