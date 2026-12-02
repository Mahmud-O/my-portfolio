import { useEffect, useRef, useState } from 'react'
import { projects } from '@/lib/data/projects'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ProjectsSection() {
  const [folderOpen, setFolderOpen] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const folderBackRef = useRef<HTMLDivElement>(null)
  const folderFrontRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const mobileCardsRef = useRef<(HTMLDivElement | null)[]>([])
  const mobileCarouselRef = useRef<HTMLDivElement>(null)

  // Display at most 8 projects for the 3x3 folder dispersion layout
  const displayProjects = [...projects].reverse()

  const getGridPos = (index: number) => {
    let row = 0, col = 0
    if (index < 3) {
      row = 0; col = index
    } else if (index === 3) {
      row = 1; col = 0 // Middle row, left card
    } else if (index === 4) {
      row = 1; col = 2 // Middle row, right card
    } else {
      row = 2; col = index - 5 // Bottom row
    }
    return { row, col }
  }

  // Effect to initialize GSAP scroll-triggered animations
  useEffect(() => {
    // Reduced motion: no folder animation — cards render visible, carousel scrollable.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFolderOpen(true)
      if (mobileCarouselRef.current) {
        mobileCarouselRef.current.style.overflowX = 'auto'
        mobileCarouselRef.current.style.pointerEvents = 'auto'
      }
      return
    }
    let ctx = gsap.context(() => {
      // Set initial folder stacking center coordinates
      gsap.set([folderBackRef.current, folderFrontRef.current], {
        xPercent: -50,
        yPercent: -50,
      })

      // Front flap rotates from the bottom margin edge
      if (folderFrontRef.current) {
        gsap.set(folderFrontRef.current, { transformOrigin: 'bottom center' })
      }

      // Pack desktop cards inside folder initially
      cardsRef.current.forEach((card) => {
        if (!card) return
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          rotation: gsap.utils.random(-6, 6),
          scale: 0.8,
          x: 0,
          y: 0,
          opacity: 0,
        })
      })

      let mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const { isDesktop, isMobile } = context.conditions as { isDesktop: boolean; isMobile: boolean }

          if (isDesktop) {
            let floatTween: gsap.core.Tween | null = null

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 50%',
                end: 'bottom 50%',
                toggleActions: 'play reverse play reverse',
                onEnter: () => { floatTween?.kill() },
                onEnterBack: () => { floatTween?.kill() },
                onLeave: () => { floatTween?.kill() },
                onLeaveBack: () => { floatTween?.kill() },
              },
              onComplete: () => {
                setFolderOpen(true)
                // Apply idle floating physics to cards upon dispersion completion
                floatTween = gsap.to(cardsRef.current.filter(Boolean), {
                  y: '+=12',
                  rotation: '+=1',
                  duration: 3.5,
                  yoyo: true,
                  repeat: -1,
                  ease: 'sine.inOut',
                  stagger: { amount: 1.5, from: 'random' },
                })
              },
              onReverseComplete: () => {
                setFolderOpen(false)
              }
            })

            // 1. Fold down the folder's front flap
            tl.to(folderFrontRef.current, {
              rotationX: -130,
              duration: 1.2,
              ease: 'power3.inOut',
            })

            // 2. Rise card stack upwards from pocket
            tl.to(cardsRef.current.filter(Boolean), {
              y: -120,
              scale: 0.85,
              opacity: 1,
              zIndex: 70, // Bring above the folded flap
              duration: 0.6,
              stagger: 0.04,
              ease: 'back.out(1.2)',
            }, '-=0.6')

            // 3. Disperse cards into their grid positions
            tl.to(cardsRef.current.filter(Boolean), {
              x: (i) => {
                const card = cardsRef.current[i]
                const w = card?.offsetWidth || 340
                const gap = 40
                const { col } = getGridPos(i)
                return (col - 1) * (w + gap)
              },
              y: (i) => {
                const card = cardsRef.current[i]
                const h = card?.offsetHeight || 480
                const gap = 40
                const { row } = getGridPos(i)
                return (row - 1) * (h + gap)
              },
              rotation: () => gsap.utils.random(-4, 4),
              scale: 1,
              duration: 1.4,
              stagger: { amount: 0.4, from: 'center' },
              ease: 'expo.out',
            }, '-=0.2')
          }

          if (isMobile) {
            const cardW = Math.min(window.innerWidth * 0.8, 340)
            const gap = 24

            // Pull mobile cards center inside the folder initially
            mobileCardsRef.current.forEach((card, i) => {
              if (!card) return
              gsap.set(card, {
                x: -(i * (cardW + gap)),
                y: 0,
                scale: 0.4,
                opacity: 0,
                rotation: gsap.utils.random(-15, 15),
              })
            })

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 60%',
              },
            })

            // 1. Fold down flap
            tl.to(folderFrontRef.current, {
              rotationX: -130,
              duration: 0.8,
              ease: 'power3.inOut',
            })

            // 2. Rise stack
            tl.to(mobileCardsRef.current.filter(Boolean), {
              y: -100,
              opacity: 1,
              scale: 0.85,
              duration: 0.6,
              stagger: 0.05,
              ease: 'back.out(1.2)',
            }, '-=0.4')

            // 3. Align slide items horizontally
            tl.to(mobileCardsRef.current.filter(Boolean), {
              x: 0,
              y: 0,
              rotation: 0,
              scale: (i) => (i === 0 ? 1 : 0.92),
              opacity: (i) => (i === 0 ? 1 : 0.5),
              duration: 0.8,
              stagger: 0.08,
              ease: 'expo.out',
              onComplete: () => {
                if (mobileCarouselRef.current) {
                  mobileCarouselRef.current.style.overflowX = 'auto'
                  mobileCarouselRef.current.style.pointerEvents = 'auto'
                }
              },
            }, '-=0.2')

            // Drag/scroll snapping interpolation logic
            if (mobileCarouselRef.current) {
              const carousel = mobileCarouselRef.current
              const onScroll = () => {
                const scrollLeft = carousel.scrollLeft
                mobileCardsRef.current.forEach((card, i) => {
                  if (!card) return
                  const cardCenter = i * (cardW + gap)
                  const dist = Math.abs(scrollLeft - cardCenter)
                  const maxDist = cardW + gap
                  const progress = Math.max(0, 1 - dist / maxDist)

                  gsap.set(card, {
                    scale: 0.92 + 0.08 * progress,
                    opacity: 0.5 + 0.5 * progress,
                  })
                })
              }

              carousel.addEventListener('scroll', onScroll, { passive: true })
              return () => {
                carousel.removeEventListener('scroll', onScroll)
              }
            }
          }
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="projects"
      ref={containerRef}
      className="bg-black min-h-[100svh] md:min-h-[150vh] relative font-sans overflow-x-clip text-white w-full flex items-center justify-center py-20 md:py-40"
    >
      {/* Background Typography */}
      <div className="absolute top-0 left-0 w-full flex items-start justify-center pointer-events-none z-0 pt-1 md:pt-0">
        <div className="text-[clamp(2.5rem,12vw,22vw)] font-black text-white/30 tracking-tighter leading-none whitespace-nowrap uppercase" aria-hidden="true">
          My Work
        </div>
      </div>

      <h2 className="sr-only">Featured projects — 8 live web apps built with React, Next.js and the MERN stack</h2>

      {/* Crimson Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-[#dc2626]/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Main Perspective Container */}
      <div className="mt-12 relative w-full max-w-7xl h-full flex items-center justify-center perspective-2000 z-10">
        {/* 3D Perspective Folder Layout (Desktop Only) */}
        {displayProjects.length > 0 && (
          <div className="hidden md:flex relative w-full h-[600px] items-center justify-center z-10 select-none">
            <div className="relative w-0 h-0">
              {/* Folder Back Cover */}
              <div
                ref={folderBackRef}
                className="absolute w-[80vw] md:w-[32vw] max-w-[380px] aspect-video bg-[#3b0811] rounded-[24px] shadow-[0_20px_50px_rgba(220,38,38,0.25)] flex items-center justify-center border border-white/5"
                style={{ zIndex: 5 }}
              >
                {/* Folder Top Tab */}
                <div className="absolute -top-5 left-6 w-32 h-8 bg-[#1e0307] rounded-t-xl border-t border-x border-white/5" />
                <div className="relative z-10 text-[#dc2626]/40 font-black text-2xl tracking-widest uppercase">
                  Archive
                </div>
              </div>

              {/* Dispersing Project Cards */}
              {displayProjects.map((project, i) => (
                <div
                  key={project.id}
                  ref={(el) => {
                    cardsRef.current[i] = el
                  }}
                  className="absolute w-[80vw] md:w-[26vw] max-w-[340px] aspect-video will-change-transform hover:!z-[100]"
                  style={{ zIndex: folderOpen ? 70 + i : 10 + i }}
                >
                  <div className="w-full h-full rounded-[24px] md:rounded-[28px] overflow-hidden border border-white/10 bg-[#111111]/80 backdrop-blur-md shadow-[0_15px_35px_rgba(0,0,0,0.4)] transition-all duration-500 group hover:scale-[1.03] hover:shadow-[0_30px_60px_rgba(220,38,38,0.2)] hover:-translate-y-2 cursor-pointer relative z-10 will-change-transform">
                    <img src={project.image} alt={project.title} width={900} height={434} loading="lazy" decoding="async" className="w-full h-full object-cover" />

                    {/* Explore Overlay — always visible: title + outcome + tech + live link */}
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-5"
                    >
                      <h3 className="text-white font-bold text-base md:text-lg mb-1">{project.title}</h3>
                      <p className="text-slate-300 text-xs leading-relaxed line-clamp-2 mb-2">{project.description}</p>
                      <span className="flex flex-wrap gap-1 mb-2">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/90">{tag}</span>
                        ))}
                      </span>
                      <span className="text-[#ef4444] font-mono tracking-wider text-[10px] md:text-xs font-semibold">EXPLORE // Live Project &rarr;</span>
                    </a>
                    
                    {/* Glow ring on hover */}
                    <div className="absolute inset-0 border-[3px] border-transparent group-hover:border-[#dc2626]/40 rounded-[24px] md:rounded-[28px] transition-colors duration-500 pointer-events-none" />
                  </div>
                </div>
              ))}

              {/* Folder Front Cover Flap */}
              <div
                ref={folderFrontRef}
                className="absolute w-[80vw] md:w-[32vw] max-w-[380px] aspect-video pointer-events-none will-change-transform"
                style={{ zIndex: 60 }}
              >
                <div className="absolute bottom-0 w-full h-[85%] bg-[#dc2626] rounded-b-[24px] rounded-t-md shadow-[0_-10px_30px_rgba(0,0,0,0.4)] flex flex-col justify-end p-6 border-t border-white/20">
                  <div className="absolute inset-0 rounded-b-[24px] shadow-[inset_0_-10px_20px_rgba(255,255,255,0.05)]" />
                  <div className="w-16 h-1.5 bg-black/20 rounded-full mx-auto mb-2" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Swipeable Carousel Overlay */}
      {displayProjects.length > 0 && (
        <div
          ref={mobileCarouselRef}
          className="md:hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen h-auto py-12 flex items-center gap-6 px-[10vw] pointer-events-none z-[100] snap-x snap-mandatory overflow-x-hidden hide-scrollbar touch-pan-x touch-pan-y"
        >
          {displayProjects.map((project, i) => (
            <a
              key={`mob-${project.id}`}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              ref={(el) => {
                mobileCardsRef.current[i] = el
              }}
              className="shrink-0 w-[80vw] max-w-[340px] h-[370px] snap-center will-change-transform relative z-10 pointer-events-auto block rounded-[24px] overflow-hidden border border-white/15 bg-[#111111] shadow-[0_20px_40px_rgba(0,0,0,0.6)] group text-left"
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                width={900}
                height={434}
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-active:scale-105"
                loading="lazy"
              />

              {/* Permanent Gradient Overlay for Mobile */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent flex flex-col justify-end p-5">
                {/* Year badge top */}
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono font-medium text-white/80 border border-white/10 uppercase">
                  {project.year || 2025}
                </div>

                {/* Title */}
                <h3 className="text-white font-bold text-base leading-tight mb-1 drop-shadow-sm">
                  {project.title}
                </h3>

                {/* Description snippet */}
                <p className="text-slate-300 text-xs line-clamp-2 leading-relaxed mb-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-3.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/10 backdrop-blur-sm px-2 py-0.5 text-[10px] font-medium text-white/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Live project button indicator */}
                <div className="flex items-center justify-between w-full bg-[#dc2626] border border-red-500/40 px-3.5 py-2 rounded-xl text-xs font-semibold text-white shadow-lg active:scale-98 transition-transform">
                  <span>Explore Live Project</span>
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  )
}
