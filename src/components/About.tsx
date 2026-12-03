import { useEffect, useRef } from 'react'
import { skills } from '../data'
import { revealOnScroll, revealStagger } from '../lib/motion'
import SectionHeading from './SectionHeading'

/** Scene 02 — a short, punchy about, plus the skills marquee. */
export default function About() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cleanReveal = revealOnScroll(rootRef.current!, '.reveal')
    const cleanStagger = revealStagger(rootRef.current!, '.skill-chip')
    return () => {
      cleanReveal()
      cleanStagger()
    }
  }, [])

  return (
    <section id="about" ref={rootRef} className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          scene="Scene 02 · About"
          title="Developer, designer, closer."
          sub="I take an idea from a first sketch to a live product that loads fast, looks sharp and turns visitors into customers."
        />
        <div className="reveal grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
            <p>
              I&rsquo;m Mahmoud Osama, a full-stack developer from Cairo, Egypt. I work
              with the MERN stack and Next.js — React and TypeScript on the front,
              Node.js, Express and real databases on the back.
            </p>
            <p>
              My work is measured by what it does for the business: a dashboard that
              saves a team hours a week, a store that checks out without friction,
              a landing page that actually converts.
            </p>
            <p className="border-l-2 border-[#dc2626] pl-4 text-white">
              &ldquo;If it doesn&rsquo;t bring clients, it&rsquo;s decoration.&rdquo;
            </p>
          </div>
          <div>
            <p className="mb-4 font-mono text-[11px] tracking-[0.3em] text-zinc-500 uppercase">
              The stack I ship with
            </p>
            <ul className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="skill-chip rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-zinc-200 transition-colors duration-300 hover:border-[#dc2626]/60 hover:bg-[#dc2626]/10 hover:text-white"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Skills marquee — the film-strip running under the scene */}
      <div
        className="mt-16 overflow-hidden border-y border-white/10 py-4"
        aria-hidden="true"
      >
        <div className="marquee-track flex w-max gap-8 font-mono text-sm tracking-[0.2em] text-zinc-500 uppercase">
          {[...skills, ...skills].map((skill, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              {skill} <span className="text-[#dc2626]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
