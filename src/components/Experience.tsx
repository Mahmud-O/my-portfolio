import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experience } from '../data'
import { revealOnScroll } from '../lib/motion'
import SectionHeading from './SectionHeading'

gsap.registerPlugin(ScrollTrigger)

/** Scene 04 — animated timeline. The rail draws itself as you scroll. */
export default function Experience() {
  const rootRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cleanupReveal = revealOnScroll(rootRef.current!, '.reveal')
    const tween = gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top 70%',
          end: 'bottom 60%',
          scrub: true,
        },
      },
    )
    return () => {
      cleanupReveal()
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <section id="journey" ref={rootRef} className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          scene="Scene 04 · Journey"
          title="The journey so far."
          sub="Freelance work, training and a degree — the road that built the stack."
        />
        <div className="relative pl-8 sm:pl-10">
          {/* Rail */}
          <div className="absolute top-0 bottom-0 left-[7px] w-px bg-white/10 sm:left-[9px]" aria-hidden="true" />
          <div
            ref={lineRef}
            className="absolute top-0 bottom-0 left-[7px] w-px origin-top bg-[#dc2626] sm:left-[9px]"
            aria-hidden="true"
          />
          <ol className="space-y-10">
            {experience.map((item) => (
              <li key={item.role} className="reveal relative">
                <span
                  className={`absolute top-1.5 -left-8 h-[15px] w-[15px] rounded-full border-2 border-[#050505] sm:-left-10 sm:h-[19px] sm:w-[19px] ${
                    item.current ? 'bg-[#dc2626]' : 'bg-zinc-500'
                  }`}
                  aria-hidden="true"
                />
                <div
                  className={`rounded-2xl border p-5 sm:p-6 ${
                    item.current
                      ? 'border-[#dc2626]/50 bg-gradient-to-br from-[#dc2626]/15 to-transparent'
                      : 'border-white/10 bg-[#0d0d0d]'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] tracking-wider text-zinc-200">
                      {item.period}
                    </span>
                    {item.current ? (
                      <span className="rounded-full bg-[#dc2626] px-3 py-1 font-mono text-[11px] tracking-wider text-white uppercase">
                        Current
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-white">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-[#ef4444]">
                    {item.org} · {item.location}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2 text-sm leading-relaxed text-zinc-400">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#dc2626]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
