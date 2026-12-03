import { useCallback, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUp, CodeXml, FolderKanban, House, PanelBottom } from 'lucide-react'
import type { Theme } from '@/components/theme-context'
import Dock from './Dock.jsx'

const sections = [
  { id: 'home', label: 'Home', icon: <House aria-hidden="true" size={22} strokeWidth={1.8} /> },
  { id: 'skills', label: 'Skills', icon: <CodeXml aria-hidden="true" size={22} strokeWidth={1.8} /> },
  { id: 'projects', label: 'Projects', icon: <FolderKanban aria-hidden="true" size={22} strokeWidth={1.8} /> },
  { id: 'footer', label: 'Footer', icon: <PanelBottom aria-hidden="true" size={22} strokeWidth={1.8} /> },
] as const

type SiteDockProps = {
  theme: Theme
}

export function SiteDock({ theme }: SiteDockProps) {
  const [activeSection, setActiveSection] = useState<string>('home')

  useEffect(() => {
    let frame = 0

    const updateActiveSection = () => {
      frame = 0
      const marker = window.innerHeight * 0.38
      let nextSection: string = sections[0].id

      sections.forEach(({ id }) => {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= marker) nextSection = id
      })

      setActiveSection(current => current === nextSection ? current : nextSection)
    }

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  const navigateTo = useCallback((id: string) => {
    const section = document.getElementById(id)
    if (!section) return

    setActiveSection(id)
    section.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }, [])

  const navigateToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }, [])

  const items = useMemo(() => [
    ...sections.map(({ id, label, icon }) => ({
      icon,
      label,
      active: activeSection === id,
      onClick: () => navigateTo(id),
    })),
    { separator: true },
    {
      icon: <ArrowUp aria-hidden="true" size={22} strokeWidth={1.8} />,
      label: 'Back to top',
      onClick: navigateToTop,
    },
  ], [activeSection, navigateTo, navigateToTop])

  if (typeof document === 'undefined') return null

  return createPortal(
    <div className="site-dock-viewport">
      <Dock
        ariaLabel="Page sections"
        items={items}
        theme={theme}
        position="bottom"
        baseItemSize={48}
        magnification={64}
        panelHeight={60}
        distance={160}
        gap={9}
        roundness={0.65}
        bounce={false}
        showIndicators
        showLabels
        tiles
        accentColor="var(--portfolio-accent)"
      />
    </div>,
    document.body,
  )
}