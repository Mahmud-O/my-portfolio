import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from './components/layout/Navbar'
import HeroSection from './components/sections/Hero'
import Preloader from './components/ui/Preloader'
import { AnimatePresence } from 'framer-motion'
import SmoothScroll from './components/ui/SmoothScroll'
import PortfolioReveal from './components/ui/PortfolioReveal'
import WelcomeSection from './components/sections/Welcome'

import ExperienceSection from './components/sections/Experience'
import ServicesSection from './components/sections/Services'
import ProjectsSection from './components/sections/Projects'
import ContactSection from './components/sections/Contact'
import { WhyHireMe } from './components/sections/WhyHireMe'
import Footer from './components/layout/Footer'

const BackToTopLazy = lazy(() => import('./components/ui/BackToTop'))

const VISITED_KEY = 'mo-portfolio-visited'

function shouldShowPreloader(): boolean {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !sessionStorage.getItem(VISITED_KEY)
  } catch {
    return true
  }
}

function DeferredBackToTop() {
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 240) {
        setShouldLoad(true)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!shouldLoad) return null

  return (
    <Suspense fallback={null}>
      <BackToTopLazy />
    </Suspense>
  )
}

function App() {
  // Order: the original fixed full-screen PORTFOLIO canvas sits above the
  // Hero until the user scrolls — that is the original behaviour. The
  // preloader runs at most ~1s and is skipped on repeat visits.
  // ContactSection is the single contact section — no duplicate CTA band.
  const [showPreloader] = useState(shouldShowPreloader)
  const [isSiteLoaded, setIsSiteLoaded] = useState(!showPreloader)

  useEffect(() => {
    if (isSiteLoaded) {
      window.__portfolioLoaded = true
      window.dispatchEvent(new Event('portfolio-loaded'))
      try {
        sessionStorage.setItem(VISITED_KEY, '1')
      } catch {
        /* sessionStorage unavailable — preloader simply runs next time */
      }
    }
  }, [isSiteLoaded])

  const handlePreloaderComplete = () => {
    setIsSiteLoaded(true)
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {showPreloader && !isSiteLoaded && (
          <Preloader onComplete={handlePreloaderComplete} />
        )}
      </AnimatePresence>
      <div className="min-h-screen font-inter antialiased bg-black relative">
        <SmoothScroll />
        <Navbar />

        {/* Fixed Background Layer for Flashlight Portfolio Reveal */}
        <div className="fixed top-0 left-0 w-full h-screen z-0 pointer-events-auto">
          <PortfolioReveal />
        </div>

        {/* Scrolling Overlay Content */}
        <main className="relative w-full overflow-hidden bg-black mt-[100vh] z-10 shadow-[0_-20px_50px_rgba(220,38,38,0.15)] border-t border-white/10">
          <HeroSection />
          <WelcomeSection />
          <ExperienceSection />
        </main>

        <ProjectsSection />
        <ServicesSection />
        <WhyHireMe />
        <ContactSection />
        <Footer />
        <DeferredBackToTop />
      </div>
    </>
  )
}

export default App
