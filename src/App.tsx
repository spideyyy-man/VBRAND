import { useCallback, useEffect, useState, lazy, Suspense } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Nav } from './sections/Nav'
import { Intro } from './sections/Intro'
import { Hero } from './sections/Hero'
import { Philosophy } from './sections/Philosophy'
import { CapabilitiesIntro } from './sections/capabilities/Intro'
import { PersonalBranding } from './sections/capabilities/Personal'
import { BrandStrategy } from './sections/capabilities/Strategy'
import { ContentProduction } from './sections/capabilities/Content'
import { DigitalPresence } from './sections/capabilities/Digital'
import { GrowthInfluence } from './sections/capabilities/Growth'
import { Work } from './sections/Work'
import { Transformation } from './sections/Transformation'
import { Studio } from './sections/Studio'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { CaseStudy } from './sections/CaseStudy'
import { useParallax, useReveals } from './lib/useReveals'
import { initScroll, measureAnchors, scrollToId } from './lib/scroll'
import type { Project } from './content/site'

/* The WebGL world is split into its own chunk so first paint is text-only. */
const Experience = lazy(() =>
  import('./three/Experience').then((m) => ({ default: m.Experience })),
)

const INTRO_KEY = 'vbrnd:intro'

export default function App() {
  const [booted, setBooted] = useState(false)
  const [intro, setIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    return sessionStorage.getItem(INTRO_KEY) !== '1'
  })
  const [active, setActive] = useState<Project | null>(null)

  useReveals()
  useParallax()

  useEffect(() => initScroll(), [])

  useEffect(() => {
    if (!intro) setBooted(true)
  }, [intro])

  /* Section offsets move once webfonts land — remeasure both systems. */
  useEffect(() => {
    const refresh = () => {
      measureAnchors()
      ScrollTrigger.refresh()
    }
    document.fonts?.ready.then(refresh).catch(() => {})
    window.addEventListener('load', refresh)
    const t = window.setTimeout(refresh, 1400)
    return () => {
      window.removeEventListener('load', refresh)
      window.clearTimeout(t)
    }
  }, [])

  const boot = useCallback(() => {
    setBooted(true)
    sessionStorage.setItem(INTRO_KEY, '1')
  }, [])

  const finish = useCallback(() => setIntro(false), [])

  const goContact = useCallback(() => {
    setActive(null)
    window.setTimeout(() => scrollToId('contact', 60), 120)
  }, [])

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-lime focus:px-5 focus:py-3 focus:font-mono focus:text-[0.7rem] focus:uppercase focus:tracking-[0.16em] focus:text-obsidian"
      >
        Skip to the work
      </a>

      <Suspense fallback={null}>
        <Experience />
      </Suspense>
      <Nav booted={booted} />

      <main className="relative z-10">
        <Hero booted={booted} />
        <Philosophy />
        <CapabilitiesIntro />
        <PersonalBranding />
        <BrandStrategy />
        <ContentProduction />
        <DigitalPresence />
        <GrowthInfluence />
        <Work onOpen={setActive} />
        <Transformation />
        <Studio />
        <Contact />
        <Footer />
      </main>

      <CaseStudy project={active} onClose={() => setActive(null)} onContact={goContact} />

      {intro && <Intro onBoot={boot} onFinish={finish} />}
    </>
  )
}
