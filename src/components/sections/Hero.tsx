import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedin, FaFacebookF } from 'react-icons/fa6'
import { IoLogoWhatsapp, IoMdMail } from 'react-icons/io'
import { ParallaxOrb } from '@/components/ui/ParallaxOrb'

const PROFILE_IMAGE_SRC = '/img/gen/modern-style-1.webp'

const ROLES = ['Developer', 'Freelancer', 'Designer', 'Creator', 'Developer']

export default function HeroSection() {
  const [profileImageAvailable, setProfileImageAvailable] = useState(true)

  const containerRef = useRef<HTMLDivElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLDivElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mounted = true
    let cleanup: (() => void) | undefined
    let hasLoadedListener = false
    let animated = false

    const showAll = () => {
      // Fallback: never leave the hero invisible (e.g. animation lib fails).
      ;[subRef, portraitRef, descRef, ctaRef, scrollRef].forEach((r) => {
        if (r.current) r.current.style.opacity = '1'
      })
      containerRef.current
        ?.querySelectorAll('.hero-heading-line')
        .forEach((el) => ((el as HTMLElement).style.opacity = '1'))
    }

    const runAnimation = async () => {
      if (animated) return
      animated = true

      // Reduced motion: show everything instantly, no parallax.
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        showAll()
        return
      }

      const { default: gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      if (!mounted) return

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.fromTo(
          subRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.1
        )

        tl.fromTo(
          '.hero-heading-line',
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
          0.2
        )

        tl.fromTo(
          portraitRef.current,
          { opacity: 0, y: 30, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.2)' },
          0.35
        )

        tl.fromTo(descRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 0.6)
        tl.fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 0.75)
        tl.fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.1)

        // Scroll Parallax for Hero Image + Text — desktop only. On mobile the
        // scrub fade left the hero black when scrolling back to the top, and
        // the entrance animation is enough on a phone.
        if (window.innerWidth >= 768 && !window.matchMedia('(pointer: coarse)').matches) {
          gsap.to(portraitRef.current, {
            y: 100,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.2,
            },
          })

          gsap.to(textRef.current, {
            y: -50,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.2,
            },
          })
        }
      }, containerRef)

      cleanup = () => ctx.revert()
    }

    const startAnimation = () => {
      if (!mounted) return
      void runAnimation()
    }

    const handleLoaded = () => {
      startAnimation()
    }

    const checkAndStart = () => {
      if (window.__portfolioLoaded) {
        startAnimation()
      } else {
        window.addEventListener('portfolio-loaded', handleLoaded)
        hasLoadedListener = true
      }
    }

    const idleId = window.requestIdleCallback
      ? window.requestIdleCallback(checkAndStart, { timeout: 1500 })
      : window.setTimeout(checkAndStart, 250)

    // Safety net: if the animation never fires, show the hero anyway.
    const safetyId = window.setTimeout(() => {
      if (!animated) showAll()
    }, 3000)

    return () => {
      mounted = false
      window.clearTimeout(safetyId)
      if (window.cancelIdleCallback) {
        window.cancelIdleCallback(idleId)
      } else {
        window.clearTimeout(idleId)
      }
      if (hasLoadedListener) {
        window.removeEventListener('portfolio-loaded', handleLoaded)
      }
      cleanup?.()
    }
  }, [])

  return (
    <section id="hero" ref={containerRef} className="relative min-h-svh flex flex-col items-center justify-center bg-grid">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <ParallaxOrb
          className="anim-orb-1 absolute rounded-full opacity-30 w-75 h-75 sm:w-100 sm:h-100 md:w-125 md:h-125 lg:w-150 lg:h-150 xl:w-175 xl:h-175"
          style={{
            top: '-10%',
            right: '-5%',
            background: 'radial-gradient(circle, rgba(220,38,38,0.3) 0%, rgba(220,38,38,0.08) 50%, transparent 100%)',
          }}
          speedX={0.03}
          speedY={0.03}
          scrollSpeed={-0.12}
        />
        <ParallaxOrb
          className="anim-orb-2 absolute rounded-full opacity-25 w-62.5 h-62.5 sm:w-87.5 sm:h-87.5 md:w-100 md:h-100 lg:w-125 lg:h-125 xl:w-150 xl:h-150"
          style={{
            bottom: '-5%',
            left: '-5%',
            background: 'radial-gradient(circle, rgba(185,28,28,0.25) 0%, rgba(185,28,28,0.06) 50%, transparent 100%)',
          }}
          speedX={-0.04}
          speedY={0.02}
          scrollSpeed={-0.08}
        />
        <ParallaxOrb
          className="anim-orb-3 absolute rounded-full opacity-15 w-50 h-50 sm:w-62.5 sm:h-62.5 md:w-75 md:h-75 lg:w-87.5 lg:h-87.5 xl:w-112.5 xl:h-112.5"
          style={{
            top: '40%',
            left: '20%',
            background: 'radial-gradient(circle, rgba(220,38,38,0.08) 0%, rgba(220,38,38,0.02) 50%, transparent 100%)',
          }}
          speedX={0.02}
          speedY={-0.03}
          scrollSpeed={-0.15}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12 h-full pt-24 pb-8 lg:pt-24 lg:pb-12">
        <div ref={textRef} className="w-full lg:w-[55%] flex flex-col items-start justify-center text-white z-20 h-full will-change-transform">
          <div ref={subRef} style={{ opacity: 0 }} className="mb-4 text-left">
            <span className="inline-block text-[#dc2626] text-xs sm:text-sm font-bold tracking-[0.3em] uppercase">
              Full-Stack Developer
            </span>
          </div>

          <div className="flex flex-col mb-6 w-full text-left hero-heading-line" style={{ opacity: 0 }}>
            <p className="leading-[0.95] pb-1 text-[clamp(2.5rem,10vw,6.5rem)] font-black uppercase tracking-tighter text-white">
              Hello, I&rsquo;m
            </p>
            {/* The single H1 on the page */}
            <h1 className="leading-[0.95] pb-1 text-[clamp(2.5rem,10vw,6.5rem)] font-black uppercase tracking-tighter text-white">
              Mahmoud Osama
            </h1>
            <div className="leading-[0.95] pb-1 overflow-hidden h-[clamp(2.5rem,10vw,6.5rem)] relative" aria-hidden="true">
              <style dangerouslySetInnerHTML={{__html: `
                @keyframes text-roll {
                  0%, 20% { transform: translateY(0%); }
                  25%, 45% { transform: translateY(-20%); }
                  50%, 70% { transform: translateY(-40%); }
                  75%, 95% { transform: translateY(-60%); }
                  100% { transform: translateY(-80%); }
                }
                .animate-text-roll {
                  animation: text-roll 8s cubic-bezier(0.25, 1, 0.5, 1) infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                  .animate-text-roll { animation: none; }
                }
              `}} />
              <div className="animate-text-roll flex flex-col">
                {ROLES.map((text, idx) => (
                  <span
                    key={idx}
                    className="text-[clamp(2.5rem,10vw,6.5rem)] font-black uppercase tracking-tighter text-transparent [-webkit-text-stroke:2px_#dc2626] m-0 p-0 pb-1 leading-[0.95] block"
                  >
                    {text}
                  </span>
                ))}
              </div>
            </div>
            <span className="sr-only">Developer, Freelancer, Designer, Creator</span>
          </div>

          <div className="mb-6 max-w-lg text-left">
            <p ref={descRef} style={{ opacity: 0 }} className="text-slate-300 text-base md:text-lg leading-relaxed font-medium">
              I build fast, full-stack web apps that turn visitors into customers — Next.js, React 19 &amp; TypeScript, Node.js, PostgreSQL and MongoDB, shipped responsive and SEO-ready.
            </p>
          </div>

          {/* Primary CTAs — thumb-friendly, min 48px tall */}
          <div
            ref={ctaRef}
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 mb-6 w-full sm:w-auto select-none"
            style={{ opacity: 0 }}
          >
            <a
              href="#projects"
              className="btn-primary min-h-12 justify-center px-7 text-base"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="btn-secondary min-h-12 justify-center px-7 text-base"
            >
              Hire Me — Let&rsquo;s Talk
            </a>
          </div>

          {/* Trust strip — facts already in the repo */}
          <p className="text-slate-400 text-sm md:text-base mb-8 font-medium">
            Freelance since 2025 <span className="text-[#dc2626] mx-1">•</span> 8+ featured projects{' '}
            <span className="text-[#dc2626] mx-1">•</span> Next.js, React 19 &amp; TypeScript
          </p>

          {/* Socials — 5 confirmed only, 48px tap targets */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 select-none">
            <a
              href="mailto:mahmoud4h5@gmail.com"
              className="w-12 h-12 rounded-full bg-white/3 border border-white/10 flex items-center justify-center transition-all duration-300 hover:bg-[#dc2626] hover:border-[#dc2626] hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] group"
              aria-label="Email Mahmoud"
            >
              <IoMdMail className="w-5 h-5 text-white transition-colors" />
            </a>

            <a
              href="https://wa.me/201016074277"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-white/3 border border-white/10 flex items-center justify-center transition-all duration-300 hover:bg-[#25D366] hover:border-[#25D366] hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] group"
              aria-label="WhatsApp"
            >
              <IoLogoWhatsapp className="w-5 h-5 text-white group-hover:text-white transition-colors" />
            </a>

            <a
              href="https://www.linkedin.com/in/ma252002/"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-white/3 border border-white/10 flex items-center justify-center transition-all duration-300 hover:bg-[#0a66c2] hover:border-[#0a66c2] hover:shadow-[0_0_20px_rgba(10,102,194,0.4)] group"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-5 h-5 text-white group-hover:text-white transition-colors" />
            </a>

            <a
              href="https://www.facebook.com/mahmoud.osama.550367"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-white/3 border border-white/10 flex items-center justify-center transition-all duration-300 hover:bg-[#1877F2] hover:border-[#1877F2] hover:shadow-[0_0_20px_rgba(24,119,242,0.4)] group"
              aria-label="Facebook"
            >
              <FaFacebookF className="w-4 h-4 text-white group-hover:text-white transition-colors animate-none" />
            </a>

            <a
              href="https://github.com/Mahmud-O"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-white/3 border border-white/10 flex items-center justify-center transition-all duration-300 hover:bg-[#dc2626] hover:border-[#dc2626] hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] group"
              aria-label="GitHub"
            >
              <FaGithub className="w-5 h-5 text-white group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        <div
          ref={portraitRef}
          className="w-full lg:w-[45%] flex justify-center items-center h-full z-10 pt-2 lg:pt-0"
          style={{ opacity: 0 }}
        >
          {profileImageAvailable ? (
            <img
              id="hero-image"
              src={PROFILE_IMAGE_SRC}
              alt="Mahmoud Osama, Full-Stack Developer"
              width={768}
              height={1154}
              fetchPriority="high"
              className="w-full max-w-[260px] sm:max-w-[320px] lg:max-w-xl max-h-[42vh] lg:max-h-[85vh] object-contain drop-shadow-[0_25px_40px_rgba(220,38,38,0.15)] pointer-events-none will-change-transform"
              loading="eager"
              onError={() => setProfileImageAvailable(false)}
            />
          ) : (
            <div className="w-48 h-48 rounded-full flex items-center justify-center bg-zinc-900 border border-white/10 text-4xl font-black text-white">
              MO
            </div>
          )}
        </div>
      </div>

      <div ref={scrollRef} style={{ opacity: 0 }} className="relative z-10 hidden md:block pb-6 text-slate-500 text-xs tracking-[0.3em] uppercase">
        Scroll
      </div>
    </section>
  )
}
