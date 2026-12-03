import { useEffect, useRef } from 'react'

/**
 * Video-player chrome: thin scroll-progress bar + current scene + percent.
 * Plain scroll listener — tracks the real scroll position for everyone.
 */
export default function ProgressBar({ scene }: { scene: string }) {
  const barRef = useRef<HTMLDivElement>(null)
  const pctRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const bar = barRef.current
    const pct = pctRef.current
    if (!bar || !pct) return
    const update = () => {
      const max = document.body.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      bar.style.transform = `scaleX(${p})`
      pct.textContent = `${Math.round(p * 100)}%`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="fixed inset-x-0 top-0 z-[90]">
      <div className="h-[3px] w-full bg-white/10">
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-[#dc2626]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
      <div className="flex items-center justify-between bg-[#050505]/85 px-4 py-1.5 font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase backdrop-blur-sm sm:px-6">
        <span className="flex items-center gap-2">
          <span className="rec-dot inline-block h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
          <span className="hidden sm:inline">Mahmoud Osama — Showreel</span>
          <span className="sm:hidden">M. Osama</span>
        </span>
        <span className="flex items-center gap-3">
          <span className="text-white">{scene}</span>
          <span ref={pctRef}>0%</span>
        </span>
      </div>
    </div>
  )
}
