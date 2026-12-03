import { useTheme } from '@/hooks/use-theme'
import { Hero } from '@/components/hero'
import { SiteHeader } from '@/components/site-header'
import { SkillsSection } from '@/components/skills-section'
import { ProjectsSection } from '@/components/projects-section'
import './portfolio.css'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="portfolio-page">
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <Hero theme={theme} />
      <SkillsSection />
      <ProjectsSection theme={theme} />
    </div>
  )
}

export default App
