import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  FaCode,
  FaDatabase,
  FaPalette,
  FaServer,
} from 'react-icons/fa'
import { FaGaugeHigh, FaMobileScreen } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import { services, type Service } from '../data'
import SectionHeading from './SectionHeading'

gsap.registerPlugin(ScrollTrigger)

const ICONS: Record<Service['icon'], IconType> = {
  code: FaCode,
  palette: FaPalette,
  server: FaServer,
  database: FaDatabase,
  mobile: FaMobileScreen,
  gauge: FaGaugeHigh,
}

// Background colour each card fades the section to while it is active.
const servicesBgColors = [
  '#2a0406', // Red Accent
  '#7f1d1d', // Dark Deep Red
  '#13031f', // Glowing Purple
  '#031707', // Glowing Green
  '#17020d', // Pink Accented
  '#140d01', // Yellow / Amber Accent
]

/**
 * Scene 05 — the OLD Services design, ported faithfully: horizontal
 * snap-scroll cards on mobile, the 3D arced pinned carousel on desktop.
 * No framer-motion here — GSAP + CSS custom properties only.
 * Pinning is desktop-only; mobile scrolls past with a normal swipe.
 */
export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const bgRefs = useRef<(HTMLDivElement | null)[]>([])
  const textRefs = useRef<(HTMLDivElement | null)[]>([])

  const displayServices: Array<Service & { isVirtual?: boolean }> = [
    ...services,
    {
      title: 'Virtual Card',
      description: '',
      image: '',
      accent: 'transparent',
      features: [],
      icon: 'code',
      isVirtual: true,
    },
  ]

  const handleMobileScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (window.innerWidth >= 769) return
    const container = e.target as HTMLDivElement
    const center = container.scrollLeft + container.offsetWidth / 2

    let activeIdx = 0
    let minDiff = Infinity

    cardsRef.current.forEach((card, i) => {
      if (!card || displayServices[i]?.isVirtual) return
      const cardCenter = card.offsetLeft + card.offsetWidth / 2
      const diff = Math.abs(cardCenter - center)
      if (diff < minDiff) {
        minDiff = diff
        activeIdx = i
      }
    })

    cardsRef.current.forEach((card, i) => {
      if (card) {
        gsap.to(card, {
          scale: i === activeIdx ? 1 : 0.9,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }
    })

    bgRefs.current.forEach((bg, i) => {
      if (bg) {
        gsap.to(bg, {
          opacity: i === activeIdx ? 1 : 0,
          duration: 0.3,
          overwrite: 'auto',
        })
      }
    })

    textRefs.current.forEach((txt, i) => {
      if (txt) {
        gsap.to(txt, {
          opacity: i === activeIdx ? 1 : 0,
          duration: 0.3,
          overwrite: 'auto',
        })
      }
    })
  }

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Desktop: 3D curved arc, pinned scrub.
      mm.add('(min-width: 769px)', () => {
        const updateCards = (p: number) => {
          cardsRef.current.forEach((card, i) => {
            if (!card) return
            const offset = i - p
            const radius = 1800
            const angleSpread = 18
            const angle = offset * angleSpread
            const rad = (angle * Math.PI) / 180
            const x = Math.sin(rad) * radius
            const y = radius - Math.cos(rad) * radius
            const z = -Math.abs(offset) * 50
            const scale = Math.max(0.4, 1 - Math.abs(offset) * 0.15)
            const rotateZ = angle
            const opacity = Math.max(0.1, 1 - Math.abs(offset) * 0.3)
            const zIndex = Math.round(100 - Math.abs(offset) * 10)

            gsap.set(card, {
              x,
              y,
              z,
              scale,
              rotationZ: rotateZ,
              rotationY: 0,
              opacity: displayServices[i]?.isVirtual ? 0 : opacity,
              zIndex,
            })
          })

          bgRefs.current.forEach((bg, i) => {
            if (!bg) return
            const itemOpacity = Math.max(0, 1 - Math.abs(i - p))
            gsap.set(bg, { opacity: itemOpacity })
            if (textRefs.current[i]) {
              gsap.set(textRefs.current[i], { opacity: itemOpacity })
            }
          })
        }

        updateCards(0)

        ScrollTrigger.create({
          // Pin the CAROUSEL WRAPPER, not the section: the header scrolls
          // up out of view first, then the full-size cards play pinned in
          // the viewport. pinType 'transform' because the section carries
          // a perspective, which would break fixed-position pinning.
          trigger: carouselRef.current,
          start: 'top top',
          end: '+=500%',
          pin: true,
          pinType: 'transform',
          anticipatePin: 1,
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress * (displayServices.length - 1)
            updateCards(p)
          },
        })
      })

      // Mobile: native snap slider, clear arc props.
      mm.add('(max-width: 768px)', () => {
        cardsRef.current.forEach((card, i) => {
          if (card) {
            gsap.set(card, { clearProps: 'x,y,z,rotation,scale,opacity,position' })
            gsap.set(card, { scale: i === 0 ? 1 : 0.9 })
          }
        })
        bgRefs.current.forEach((bg, i) => {
          if (bg) {
            gsap.set(bg, { clearProps: 'opacity' })
            gsap.set(bg, { opacity: i === 0 ? 1 : 0 })
          }
        })
        textRefs.current.forEach((txt, i) => {
          if (txt) {
            gsap.set(txt, { clearProps: 'opacity' })
            gsap.set(txt, { opacity: i === 0 ? 1 : 0 })
          }
        })
      })
    }, sectionRef)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div id="services" className="relative">
      <section
        ref={sectionRef}
        aria-label="Services"
        className="relative min-h-screen w-full overflow-hidden border-t border-white/5 bg-[#050505] md:perspective-[1000px]"
      >
        {/* Section header — inside the section so it shares the section
            background and the dynamic per-card colour fades. It scrolls
            up out of view before the carousel pins; it does not need to
            stay visible in the viewport. */}
        <div className="relative z-20 px-5 pt-20 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              scene="Scene 05 · Services"
              title="What I build for you."
              sub="From the first sketch to a live product — one developer, end to end. Swipe through the services."
            />
          </div>
        </div>

        {/* Background orbs */}
        <div className="pointer-events-none absolute inset-0 z-10 opacity-20" aria-hidden="true">
          <div
            className="absolute top-40 right-20 h-56 w-56 rounded-full md:h-[25rem] md:w-[25rem]"
            style={{
              background:
                'radial-gradient(circle, rgba(220,53,58,0.2) 0%, rgba(220,53,58,0.06) 50%, transparent 100%)',
            }}
          />
          <div
            className="absolute bottom-20 left-10 h-48 w-48 rounded-full md:h-[22rem] md:w-[22rem]"
            style={{
              background:
                'radial-gradient(circle, rgba(158,42,47,0.15) 0%, rgba(158,42,47,0.04) 50%, transparent 100%)',
            }}
          />
        </div>

        {/* Dynamic background colours */}
        {displayServices.map((_, i) => (
          <div
            key={`bg-${i}`}
            ref={(el) => {
              bgRefs.current[i] = el
            }}
            className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-colors duration-500"
            style={{ backgroundColor: servicesBgColors[i] || '#000000' }}
          />
        ))}

        {/* Carousel wrapper — the pinned element on desktop (md:h-screen).
            It holds the watermark AND the carousel: the watermark is a
            sibling of the horizontal scroller, not a child of it, so on
            mobile it cannot slide away with the cards when the user swipes
            — it stays centred behind them, like the old site. */}
        <div
          ref={carouselRef}
          className="relative z-10 md:h-screen md:transform-3d"
        >
          {/* Watermark titles — absolute in the wrapper (the pinned
              element), so it stays centred behind the cards for the whole
              pin on desktop and stays put on mobile swipes. It is
              pointer-events-none, so it never intercepts scrolling or
              shifts the cards. */}
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center select-none">
            {displayServices.map((_, i) => (
              <div
                key={`text-${i}`}
                ref={(el) => {
                  textRefs.current[i] = el
                }}
                className="absolute text-[22vw] leading-none font-black tracking-tighter whitespace-nowrap text-white/10 uppercase mix-blend-overlay md:text-[18vw] md:text-transparent"
                style={{ WebkitTextStroke: '2px rgba(255,255,255,0.15)', opacity: 0 }}
                aria-hidden="true"
              >
                SERVICES
              </div>
            ))}
          </div>

          {/* Circular carousel (desktop) / snap slider (mobile).
              On desktop it fills the pinned wrapper so the 530px cards sit
              centred with room to spare. */}
          <div
            className="relative z-10 flex h-full w-full touch-pan-x touch-pan-y items-center gap-5 overflow-x-auto overflow-y-hidden px-[10vw] snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:h-full md:justify-center md:gap-0 md:overflow-visible md:px-0 md:transform-3d"
            onScroll={handleMobileScroll}
          >
            {displayServices.map((service, i) => (
              <div
                key={service.title || `virtual-${i}`}
                ref={(el) => {
                  cardsRef.current[i] = el
                }}
                className={`relative z-10 pointer-events-auto shrink-0 snap-center will-change-transform md:absolute ${
                  service.isVirtual ? 'hidden opacity-0! pointer-events-none! md:flex' : ''
                } w-[80vw] sm:w-[350px] md:w-[420px] h-[460px] md:h-[530px] rounded-[30px] flex flex-col justify-between`}
              >
                {!service.isVirtual && <ServiceCard service={service} index={i} />}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const rectRef = useRef<DOMRect | null>(null)

  const Icon = ICONS[service.icon]
  const formattedIndex = String(index + 1).padStart(2, '0')

  const handleMouseEnter = () => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    setHovered(true)
    if (cardRef.current) rectRef.current = cardRef.current.getBoundingClientRect()
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const el = cardRef.current
    if (!el) return
    if (!rectRef.current) rectRef.current = el.getBoundingClientRect()
    const rect = rectRef.current
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    // Mouse-follow glow position (CSS vars feed the radial gradients).
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
    // 3D tilt on the inner card (GSAP owns the outer wrapper's transform).
    const rx = ((y / rect.height) * 2 - 1) * -4
    const ry = ((x / rect.width) * 2 - 1) * 4
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`
  }

  const handleMouseLeave = () => {
    setHovered(false)
    rectRef.current = null
    if (cardRef.current) cardRef.current.style.transform = ''
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative flex h-full cursor-default flex-col justify-between overflow-hidden rounded-[30px] border border-white/[0.07] bg-[#101010]/85 p-4 shadow-[0_28px_70px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.1)] transition-shadow duration-300 will-change-transform"
      style={{ ['--accent' as string]: service.accent } as React.CSSProperties}
    >
      {/* Interactive glowing border mask */}
      <div
        className="pointer-events-none absolute inset-0 z-30 rounded-[30px]"
        style={{
          background:
            'radial-gradient(130px circle at var(--mx, 210px) var(--my, 240px), color-mix(in srgb, var(--accent) 28%, transparent), transparent 100%)',
          padding: '1.5px',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
        }}
        aria-hidden="true"
      />

      {/* Geometric corners */}
      <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
        {(['top-0 left-0 border-t border-l', 'top-0 right-0 border-t border-r', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'] as const).map((pos) => (
          <div
            key={pos}
            className={`absolute ${pos} h-3.5 w-3.5 transition-all duration-300 group-hover:h-4.5 group-hover:w-4.5`}
            style={{ borderColor: hovered ? service.accent : 'rgba(255,255,255,0.2)' }}
          />
        ))}
      </div>

      {/* Spotlight tracker */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background:
            'radial-gradient(circle at var(--mx, 210px) var(--my, 240px), color-mix(in srgb, var(--accent) 15%, transparent) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Top hover accent bar */}
      <div
        className="absolute top-0 right-0 left-0 z-10 h-0.5 rounded-t-[30px] transition-transform duration-300"
        style={{
          backgroundColor: service.accent,
          transform: hovered ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left',
        }}
        aria-hidden="true"
      />

      {/* Full card image */}
      <div className="relative z-10 h-full w-full overflow-hidden rounded-[20px] select-none">
        <img
          src={service.image}
          alt={service.title}
          width={900}
          height={434}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Floating icon box */}
        <div className="absolute top-4 left-4 z-30 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
          <Icon size={18} style={{ color: service.accent }} />
        </div>

        {/* Index number */}
        <span className="absolute top-4 right-4 z-30 rounded-md border border-white/5 bg-black/50 px-2.5 py-1 font-mono text-[9px] tracking-widest text-white/70 uppercase backdrop-blur-md">
          {formattedIndex} // SVC
        </span>

        {/* Bottom title overlay */}
        <div className="absolute right-4 bottom-4 left-4 z-30 translate-y-1 rounded-xl border border-white/10 bg-black/60 p-4 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0">
          <h3 className="mb-1 text-sm font-bold text-white md:text-base">{service.title}</h3>
          <p className="mb-2 text-[10px] leading-relaxed text-slate-300 md:text-xs">
            {service.description}
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            {service.features.map((feat) => (
              <span
                key={feat}
                className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 text-[8px] font-medium text-slate-300 md:text-[9px]"
              >
                {feat}
              </span>
            ))}
          </div>
        </div>

        {/* Glossy vignette */}
        <div
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}
