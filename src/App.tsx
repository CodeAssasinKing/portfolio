import { useTheme } from '@/hooks/use-theme'
import { Hero } from '@/components/hero'
import { SiteHeader } from '@/components/site-header'
import './portfolio.css'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="portfolio-page">
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <Hero theme={theme} />
    </div>
  )
}

export default App
