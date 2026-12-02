import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const PROFILE_IMAGE_SRC = '/img/gen/modern-style-3.webp'

/**
 * Interactive PORTFOLIO canvas — the FIRST section of the page, in normal
 * flow (not fixed, no 100vh spacer). Mobile ~78svh, desktop up to 100svh.
 * Desktop: flashlight follows the mouse. Touch: drag/tap moves the reveal,
 * and it auto-animates slowly when idle so the effect is visible with no mouse.
 * A scroll cue at the bottom always takes you to the Hero — the canvas
 * never traps the visitor.
 */
export default function PortfolioReveal() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cropBoxRef = useRef<HTMLDivElement>(null)
  const holeRectRef = useRef<SVGRectElement>(null)

  const [bgColor, setBgColor] = useState('bg-black')
  const [boxSize, setBoxSize] = useState(280)
  const [isCoarse, setIsCoarse] = useState(false)
  const boxSizeRef = useRef(280)
  const lastPointerAt = useRef(0)

  // Custom dark themed background color palette
  const colors = [
    'bg-black',
    'bg-[#111111]',
    'bg-[#1e0307]',
    'bg-[#3b0811]',
    'bg-[#580b18]',
    'bg-[#7f1d1d]',
  ]

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches
    setIsCoarse(coarse)
    const size = window.innerWidth < 768 ? 200 : 280
    boxSizeRef.current = size
    setBoxSize(size)
    const onResize = () => {
      const next = window.innerWidth < 768 ? 200 : 280
      boxSizeRef.current = next
      setBoxSize(next)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !cropBoxRef.current || !holeRectRef.current) return

    // Respect reduced-motion: no cursor-follow or auto animation at all.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const coarse = window.matchMedia('(pointer: coarse)').matches
    const box = boxSizeRef.current

    // Start the hole in the centre so the reveal is visible immediately.
    const rect = section.getBoundingClientRect()
    const cx = rect.width / 2 - box / 2
    const cy = rect.height / 2 - box / 2
    gsap.set([cropBoxRef.current, holeRectRef.current], {
      x: cx,
      y: cy,
      scale: coarse ? 1 : 0.8,
      opacity: coarse ? 1 : 0,
      transformOrigin: '50% 50%',
    })

    // GSAP quickTo for high performance pointer-follow lag
    const xToBox = gsap.quickTo(cropBoxRef.current, 'x', { duration: 0.8, ease: 'power3.out' })
    const yToBox = gsap.quickTo(cropBoxRef.current, 'y', { duration: 0.8, ease: 'power3.out' })
    const xToHole = gsap.quickTo(holeRectRef.current, 'x', { duration: 0.8, ease: 'power3.out' })
    const yToHole = gsap.quickTo(holeRectRef.current, 'y', { duration: 0.8, ease: 'power3.out' })

    const moveTo = (clientX: number, clientY: number) => {
      const r = section.getBoundingClientRect()
      const size = boxSizeRef.current
      const x = Math.min(Math.max(clientX - r.left - size / 2, -size / 2), r.width - size / 2)
      const y = Math.min(Math.max(clientY - r.top - size / 2, -size / 2), r.height - size / 2)
      xToBox(x)
      yToBox(y)
      xToHole(x)
      yToHole(y)
    }

    const handlePointerMove = (e: PointerEvent) => {
      lastPointerAt.current = Date.now()
      moveTo(e.clientX, e.clientY)
    }

    const handlePointerEnter = () => {
      if (coarse) return
      gsap.to([cropBoxRef.current, holeRectRef.current], {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: 'back.out(1.5)',
      })
    }

    const handlePointerLeave = () => {
      if (coarse) return
      gsap.to([cropBoxRef.current, holeRectRef.current], {
        opacity: 0,
        scale: 0.8,
        duration: 0.4,
        ease: 'power2.inOut',
      })
    }

    // Touch auto-animate: slow drift so the reveal is alive with no mouse.
    // Pauses for 5s after the visitor drags/taps, then resumes.
    let tick: gsap.core.Tween | null = null
    if (coarse) {
      const state = { t: 0 }
      tick = gsap.to(state, {
        t: Math.PI * 2,
        duration: 14,
        repeat: -1,
        ease: 'none',
        onUpdate: () => {
          if (Date.now() - lastPointerAt.current < 5000) return
          const r = section.getBoundingClientRect()
          const size = boxSizeRef.current
          const x = r.width / 2 - size / 2 + Math.sin(state.t) * r.width * 0.22
          const y = r.height / 2 - size / 2 + Math.sin(state.t * 1.7) * r.height * 0.16
          xToBox(x)
          yToBox(y)
          xToHole(x)
          yToHole(y)
        },
      })
    }

    section.addEventListener('pointermove', handlePointerMove)
    section.addEventListener('pointerdown', handlePointerMove)
    section.addEventListener('pointerenter', handlePointerEnter)
    section.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      tick?.kill()
      section.removeEventListener('pointermove', handlePointerMove)
      section.removeEventListener('pointerdown', handlePointerMove)
      section.removeEventListener('pointerenter', handlePointerEnter)
      section.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  // Shared inner content structure
  const contentJSX = (
    <>
      {/* Background Typography — decorative, not a heading */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 select-none" aria-hidden="true">
        <div className="text-[clamp(2.75rem,17vw,18vw)] font-black text-white leading-none tracking-tighter">
          PO
          <span className="text-transparent [-webkit-text-stroke:4px_#dc2626]">R</span>
          TF
          <span className="text-transparent [-webkit-text-stroke:4px_#dc2626]">O</span>
          LIO
        </div>
      </div>

      {/* Center Image Content */}
      <div className="relative z-20 flex flex-col items-center justify-center w-full max-w-7xl mx-auto px-6">
        <div className="relative w-full max-w-[220px] sm:max-w-sm md:max-w-md flex justify-center z-20">
          <img
            src={PROFILE_IMAGE_SRC}
            alt="Portfolio Portrait"
            width={551}
            height={560}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-auto border-4 border-white/15 shadow-2xl rounded-2xl"
          />
        </div>
      </div>
    </>
  )

  return (
    <section
      ref={sectionRef}
      aria-label="Portfolio intro"
      style={{ touchAction: 'pan-y' }}
      className={`relative w-full h-[78svh] min-h-[540px] md:h-svh md:min-h-[600px] ${bgColor} transition-colors duration-500 overflow-hidden flex items-center justify-center cursor-crosshair`}
    >
      {/* Layer 1: Base Layer (Sharp) */}
      {contentJSX}

      {/* Layer 2: Backdrop Blur Overlay */}
      <div
        className="absolute inset-0 z-30 pointer-events-none"
        style={{
          WebkitBackdropFilter: 'blur(6px) brightness(0.65)',
          backdropFilter: 'blur(6px) brightness(0.65)',
        }}
      />

      {/* SVG Mask Definition */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <filter id="soft-edges" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="15" />
          </filter>
          <mask id="reveal-mask">
            <rect width="100%" height="100%" fill="black" />
            <rect
              ref={holeRectRef}
              width={boxSize}
              height={boxSize}
              fill="white"
              x="0"
              y="0"
              filter="url(#soft-edges)"
            />
          </mask>
        </defs>
      </svg>

      {/* Layer 3: Reveal Layer (Clipped duplication overlay) */}
      <div
        className={`absolute inset-0 z-40 pointer-events-none ${bgColor} transition-colors duration-500 flex items-center justify-center`}
        style={{
          WebkitMaskImage: 'url(#reveal-mask)',
          maskImage: 'url(#reveal-mask)',
        }}
      >
        {contentJSX}
      </div>

      {/* Layer 4: Dashed Crop Box Outline */}
      <div
        ref={cropBoxRef}
        className="absolute top-0 left-0 z-50 pointer-events-none flex items-center justify-center"
        style={{ width: boxSize, height: boxSize }}
      >
        <div className="absolute inset-0 shadow-[0_0_25px_rgba(220,38,38,0.25)]" />
        <svg className="absolute inset-0 w-full h-full">
          <rect
            width="100%"
            height="100%"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2.5"
            className="marching-ants"
          />
        </svg>
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-[#dc2626] border border-white" />
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#dc2626] border border-white" />
        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-[#dc2626] border border-white" />
        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-[#dc2626] border border-white" />
      </div>

      {/* Layer 5: Color Selector Panel — compact 28px dots on mobile */}
      <div className="absolute bottom-[4.5rem] md:bottom-16 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2 md:gap-4 p-2 md:p-4 bg-transparent pointer-events-auto">
        {colors.map((color) => (
          <button
            key={color}
            onClick={() => setBgColor(color)}
            className={`w-7 h-7 md:w-8 md:h-8 rounded-full shadow-md transition-all duration-300 hover:scale-110 ${color} ${
              bgColor === color
                ? 'scale-110 ring-4 ring-white/60 shadow-[0_0_15px_rgba(220,38,38,0.5)]'
                : 'border-2 border-white/40 hover:border-white'
            }`}
            aria-label="Change background color"
          />
        ))}
      </div>

      {/* Scroll cue — always takes you to the Hero, so the canvas never traps you */}
      <a
        href="#hero"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[60] flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-black/60 px-5 py-2.5 text-xs font-bold tracking-[0.2em] uppercase text-white backdrop-blur-md transition-colors hover:border-[#dc2626] hover:bg-[#dc2626]"
      >
        Meet Mahmoud
        <span aria-hidden="true" className="animate-bounce inline-block">↓</span>
      </a>
      <p className="absolute bottom-[7rem] md:bottom-28 left-1/2 -translate-x-1/2 z-[60] text-[10px] tracking-[0.25em] uppercase text-white/40 pointer-events-none whitespace-nowrap">
        {isCoarse ? 'Drag to reveal' : 'Move your cursor to reveal'}
      </p>
    </section>
  )
}
