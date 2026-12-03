import { useEffect, useRef } from 'react'
import { projects } from '../data'
import { revealStagger } from '../lib/motion'
import SectionHeading from './SectionHeading'

/** Scene 03 — cinematic project cards, each one a frame of the showreel. */
export default function Projects() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => revealStagger(rootRef.current!, '.project-card'), [])

  return (
    <section id="work" ref={rootRef} className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          scene="Scene 03 · Work"
          title="Selected work."
          sub="Eight live products — stores, dashboards, platforms and apps. Every one is deployed and clickable."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="project-card group overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#dc2626]/60 hover:shadow-[0_25px_60px_rgba(220,38,38,0.2)]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} — screenshot`}
                  width={900}
                  height={434}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-white uppercase backdrop-blur">
                  Frame {String(i + 1).padStart(2, '0')} · {project.year}
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.04] hover:bg-[#dc2626] hover:text-white hover:shadow-[0_10px_30px_rgba(220,38,38,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ef4444]"
                >
                  Watch it live <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
