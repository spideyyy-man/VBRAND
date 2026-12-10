import { useCallback, useEffect, useState, lazy, Suspense } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Nav } from './sections/Nav'
import { Intro } from './sections/Intro'
import { Hero } from './sections/Hero'
import { Problem } from './sections/Problem'
import { Transformation } from './sections/Transformation'
import { Position } from './sections/Position'
import { Anatomy } from './sections/Anatomy'
import { Perception } from './sections/Perception'
import { Personal } from './sections/Personal'
import { Signature } from './sections/Signature'
import { Services } from './sections/Services'
import { Difference } from './sections/Difference'
import { Audience } from './sections/Audience'
import { Blueprint } from './sections/Blueprint'
import { Execution } from './sections/Execution'
import { ArtDirection } from './sections/ArtDirection'
import { ContentFormats } from './sections/ContentFormats'
import { Digital } from './sections/Digital'
import { Social } from './sections/Social'
import { Distribution } from './sections/Distribution'
import { Engagement } from './sections/Engagement'
import { Growth } from './sections/Growth'
import { Ecosystem } from './sections/Ecosystem'
import { ChapterBreak } from './sections/ChapterBreak'
import { Work } from './sections/Work'
import { BeforeAfter } from './sections/BeforeAfter'
import { Studio } from './sections/Studio'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { CaseStudy } from './sections/CaseStudy'
import { useParallax, useReveals } from './lib/useReveals'
import { initScroll, measureAnchors } from './lib/scroll'
import { requestInquiry } from './lib/inquiry'
import { PROJECTS, type Project } from './content/site'

/* The WebGL world is split into its own chunk so first paint is text-only. */
const Experience = lazy(() =>
  import('./three/Experience').then((m) => ({ default: m.Experience })),
)

const INTRO_KEY = 'vbrnd:intro'

/* Storage can be blocked (private mode, sandboxed iframe) — never let it throw. */
const readIntroFlag = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}
const writeIntroFlag = () => {
  try {
    sessionStorage.setItem(INTRO_KEY, '1')
  } catch {
    /* storage unavailable: the intro simply shows again */
  }
}
const HASH = /^#work\/([a-z-]+)$/

const projectFromHash = () => {
  const match = window.location.hash.match(HASH)
  return match ? (PROJECTS.find((p) => p.id === match[1]) ?? null) : null
}

export default function App() {
  const [booted, setBooted] = useState(false)
  const [intro, setIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    return !readIntroFlag()
  })
  const [active, setActive] = useState<Project | null>(null)

  /*
   * The WebGL world is ~990 kB and compiles ~16 shader programs. Mounting it a
   * beat after first paint keeps the hero text (our LCP element) fast and lets
   * the canvas fade in behind it instead of blocking the first frames.
   */
  const [showCanvas, setShowCanvas] = useState(false)

  useReveals()
  useParallax()

  useEffect(() => initScroll(), [])

  useEffect(() => {
    if (!intro) setBooted(true)
  }, [intro])

  useEffect(() => {
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => setShowCanvas(true), { timeout: 1500 })
      : window.setTimeout(() => setShowCanvas(true), 260)
    return () => {
      if (window.cancelIdleCallback && typeof idle === 'number') window.cancelIdleCallback(idle)
      else window.clearTimeout(idle as number)
    }
  }, [])

  /* Case studies are addressable: #work/northbound survives reload and back. */
  useEffect(() => {
    const sync = () => setActive(projectFromHash())
    sync()
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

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
    writeIntroFlag()
  }, [])

  const finish = useCallback(() => setIntro(false), [])

  const openProject = useCallback((id: string) => {
    const project = PROJECTS.find((p) => p.id === id) ?? null
    if (!project) return
    history.pushState({ project: id }, '', `#work/${id}`)
    setActive(project)
  }, [])

  const closeProject = useCallback(() => {
    setActive(null)
    history.pushState({}, '', window.location.pathname + window.location.search)
  }, [])

  const navigateProject = useCallback((id: string) => {
    const project = PROJECTS.find((p) => p.id === id) ?? null
    if (!project) return
    history.replaceState({ project: id }, '', `#work/${id}`)
    setActive(project)
  }, [])

  const inquiryFromStudy = useCallback((projectName?: string) => {
    setActive(null)
    history.pushState({}, '', window.location.pathname)
    window.setTimeout(() => requestInquiry({ project: projectName }), 120)
  }, [])

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-lime focus:px-5 focus:py-3 focus:font-mono focus:text-[0.7rem] focus:uppercase focus:tracking-[0.16em] focus:text-obsidian"
      >
        Skip to the work
      </a>

      {showCanvas && (
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      )}
      <Nav booted={booted} />

      <main className="relative z-10">
        <Hero booted={booted} />
        <Problem />
        <Transformation />
        <Position />
        <Anatomy />
        <Perception />
        <Personal />
        <Signature />
        <Services />
        <Difference />
        <Audience />
        <Blueprint />
        <Execution />
        <ArtDirection />
        <ContentFormats />
        <Digital />
        <Social />
        <Distribution />
        <Engagement />
        <Growth />
        <Ecosystem />
        <ChapterBreak />
        <Work onOpen={openProject} />
        <BeforeAfter />
        <Studio />
        <Contact />
        <Footer />
      </main>

      <CaseStudy
        project={active}
        onClose={closeProject}
        onNavigate={navigateProject}
        onContact={inquiryFromStudy}
      />

      {intro && <Intro onBoot={boot} onFinish={finish} />}
    </>
  )
}
