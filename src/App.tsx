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
import { WhyHireMe, CtaBand } from './components/sections/CtaBand'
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
  // First paint is the Hero, not a 100vh art screen: the PortfolioReveal
  // now lives further down the page as an interactive interlude.
  // The preloader runs at most ~1s and is skipped on repeat visits.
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

        {/* Hero is the first viewport: value proposition + CTAs above the fold */}
        <main className="relative w-full overflow-hidden bg-black z-10">
          <HeroSection />
          <WelcomeSection />
          <ExperienceSection />
        </main>

        {/* Interactive portrait interlude — no longer blocks the first paint */}
        <PortfolioReveal />

        <ProjectsSection />
        <ServicesSection />
        <WhyHireMe />
        <ContactSection />
        <CtaBand />
        <Footer />
        <DeferredBackToTop />
      </div>
    </>
  )
}

export default App
