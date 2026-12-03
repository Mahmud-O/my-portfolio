import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const NAME = 'MAHMOUD OSAMA'

/** Cinematic intro: kinetic name, tagline, progress bar, then the curtain lifts. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    // Safety net: never trap the visitor if animation fails.
    const failsafe = window.setTimeout(() => {
      setGone(true)
      onDone()
    }, 4500)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(failsafe)
          setGone(true)
          onDone()
        },
      })
      tl.from('.intro-letter', {
        yPercent: 110,
        opacity: 0,
        duration: 0.7,
        ease: 'power4.out',
        stagger: 0.045,
      })
        .from(
          '.intro-tag',
          { y: 18, opacity: 0, duration: 0.5, ease: 'power3.out' },
          '-=0.25',
        )
        .fromTo(
          '.intro-bar-fill',
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: 'power2.inOut' },
          '-=0.3',
        )
        .to(
          '.intro-inner',
          { yPercent: -12, opacity: 0, duration: 0.45, ease: 'power2.in' },
          '+=0.15',
        )
        .to(
          root,
          { yPercent: -100, duration: 0.7, ease: 'power4.inOut' },
          '-=0.1',
        )
    }, root)
    return () => {
      window.clearTimeout(failsafe)
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (gone) return null

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] px-6"
      aria-hidden="true"
    >
      <div className="intro-inner flex w-full max-w-3xl flex-col items-center text-center">
        <p className="mb-4 font-mono text-[11px] tracking-[0.35em] text-[#ef4444] uppercase">
          <span className="rec-dot mr-2 inline-block h-2 w-2 rounded-full bg-[#dc2626]" />
          Scene 01 · Intro
        </p>
        <p className="overflow-hidden text-[clamp(1.7rem,8vw,6rem)] leading-none font-bold tracking-tight whitespace-nowrap text-white sm:text-7xl md:text-8xl">
          {NAME.split('').map((ch, i) => (
            <span
              key={i}
              className="intro-letter inline-block will-change-transform"
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </p>
        <p className="intro-tag mt-5 font-mono text-[11px] tracking-[0.2em] text-zinc-400 uppercase sm:text-sm sm:tracking-[0.25em]">
          Full-Stack Developer · MERN
        </p>
        <div className="intro-bar mt-10 h-[3px] w-56 overflow-hidden rounded bg-white/10 sm:w-72">
          <div className="intro-bar-fill h-full w-full origin-left bg-[#dc2626]" />
        </div>
        <p className="mt-3 font-mono text-[10px] tracking-[0.3em] text-zinc-500 uppercase">
          Loading the showreel
        </p>
      </div>
    </div>
  )
}
