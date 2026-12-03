import { useTheme } from '@/hooks/use-theme'
import { Hero } from '@/components/hero'
import { SiteHeader } from '@/components/site-header'
import { SkillsSection } from '@/components/skills-section'
import { ProjectsSection } from '@/components/projects-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteDock } from '@/components/site-dock'
import './portfolio.css'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="portfolio-page">
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <Hero theme={theme} />
      <SkillsSection />
      <ProjectsSection theme={theme} />
      <SiteFooter theme={theme} />
      <SiteDock theme={theme} />
    </div>
  )
}

export default App
