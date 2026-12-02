import { timelineData } from '@/lib/constants'
import type { TimelineItem } from '@/lib/types'

/**
 * Experience & Education — mobile-first single-column timeline.
 *
 * Redesign notes (Dec 2026):
 * - The old alternating central timeline is gone: it was hard to read on a
 *   phone (right-aligned text, huge gaps, a giant "EXPERIENCE" watermark
 *   overlapping the header, and GSAP reveals that could leave cards
 *   invisible). Every entry is now one full-width card on a single left
 *   rail, on mobile and desktop alike.
 * - No GSAP / no scroll-triggered opacity in this section: cards are
 *   visible by default and only get a small CSS fade-up on load, so the
 *   content can never get stuck invisible.
 * - All facts come from the CV via timelineData — nothing invented here.
 */
export default function ExperienceSection() {
  const featured = timelineData[0]
  const rest = timelineData.slice(1)

  return (
    <section
      id="experience"
      className="relative w-full bg-black py-16 sm:py-24 px-5 overflow-x-clip border-t border-white/5"
    >
      <style>{`
        @keyframes exp-fade-up {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .exp-reveal { animation: exp-fade-up 0.6s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .exp-reveal { animation: none; }
        }
      `}</style>

      <div className="relative w-full max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-10 sm:mb-12">
          <p className="text-[#dc2626] text-xs font-bold tracking-[0.3em] uppercase mb-3">
            My Journey
          </p>
          <h2 className="text-[clamp(1.75rem,7vw,2.75rem)] font-black uppercase tracking-tight leading-none text-white">
            Experience &amp; Education
          </h2>
          <p className="text-slate-400 text-base leading-relaxed mt-4 max-w-xl">
            Freelance full-stack developer since 2025 — trained at ITI and
            Digilians, Egyptian Military Academy.
          </p>
        </div>

        {/* Single-column timeline */}
        <ol className="relative flex flex-col gap-5 sm:gap-6 border-l-2 border-white/10 ml-2 sm:ml-3 pl-6 sm:pl-8">
          {featured && (
            <ExperienceCard item={featured} index={0} featured />
          )}
          {rest.map((item, i) => (
            <ExperienceCard key={item.id} item={item} index={i + 1} />
          ))}
        </ol>
      </div>
    </section>
  )
}

function ExperienceCard({
  item,
  index,
  featured = false,
}: {
  item: TimelineItem
  index: number
  featured?: boolean
}) {
  const Icon = item.icon

  return (
    <li className="exp-reveal relative" style={{ animationDelay: `${Math.min(index, 4) * 90}ms` }}>
      {/* Timeline dot on the rail */}
      <span
        aria-hidden="true"
        className="absolute -left-6 sm:-left-8 top-7 -translate-x-1/2 flex items-center justify-center"
      >
        <span
          className="block w-4 h-4 rounded-full border-2 border-black"
          style={{
            backgroundColor: item.accent,
            boxShadow: `0 0 0 3px ${item.accent}30, 0 0 12px ${item.accent}66`,
          }}
        />
      </span>

      <article
        className={`rounded-2xl border p-5 sm:p-7 ${
          featured
            ? 'border-red-500/40 bg-gradient-to-b from-[#1e0307] to-[#111111]'
            : 'border-white/10 bg-[#111111]/80'
        }`}
      >
        {/* Date + type badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span
            className="inline-flex items-center rounded-full px-3 py-1.5 text-xs font-mono font-semibold tracking-wide"
            style={{
              backgroundColor: `${item.accent}1f`,
              color: item.accent,
              border: `1px solid ${item.accent}40`,
            }}
          >
            {item.period}
          </span>
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
            {item.type === 'experience' ? 'Experience' : 'Education'}
          </span>
          {featured && (
            <span className="inline-flex items-center rounded-full bg-[#dc2626] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              Current
            </span>
          )}
        </div>

        {/* Role + org */}
        <div className="flex items-start gap-3 mb-1">
          <span
            className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40"
            style={{ color: item.accent }}
          >
            <Icon size={22} />
          </span>
          <div className="min-w-0">
            <h3 className="text-lg sm:text-xl font-bold leading-snug text-white">
              {item.role}
            </h3>
            <p
              className="text-sm sm:text-base font-semibold leading-snug mt-0.5"
              style={{ color: item.accent }}
            >
              {item.org}
            </p>
          </div>
        </div>

        {/* Summary */}
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-3">
          {item.desc}
        </p>

        {/* Bullets */}
        {item.bullets && item.bullets.length > 0 && (
          <ul className="mt-4 flex flex-col gap-3">
            {item.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
                <span className="text-slate-400 text-sm sm:text-[15px] leading-relaxed">
                  {bullet}
                </span>
              </li>
            ))}
          </ul>
        )}
      </article>
    </li>
  )
}
