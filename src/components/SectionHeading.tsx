import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Kinetic section heading: the scene label's rule draws itself, the title
 * words slide up one by one, the sub fades in.
 */
export default function SectionHeading({
  scene,
  title,
  sub,
}: {
  scene: string
  title: string
  sub?: string
}) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.heading-rule', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 88%', once: true },
      })
      gsap.from('.heading-word', {
        yPercent: 110,
        duration: 0.7,
        ease: 'power4.out',
        stagger: 0.06,
        scrollTrigger: { trigger: rootRef.current, start: 'top 88%', once: true },
      })
      gsap.from('.heading-fade', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: rootRef.current, start: 'top 88%', once: true },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="mb-10 sm:mb-14">
      <p className="heading-fade mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-[#ef4444] uppercase">
        <span
          className="heading-rule inline-block h-px w-8 bg-[#dc2626]"
          aria-hidden="true"
        />
        {scene}
      </p>
      <h2 className="text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
        {title.split(' ').map((word, i) => (
          <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
            <span className="heading-word inline-block will-change-transform">
              {word}
              {i < title.split(' ').length - 1 ? '\u00A0' : ''}
            </span>
          </span>
        ))}
      </h2>
      {sub ? (
        <p className="heading-fade mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {sub}
        </p>
      ) : null}
    </div>
  )
}
