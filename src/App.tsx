import { ArrowUpRight, Moon, Sparkles, Sun } from 'lucide-react'
import heroImage from './assets/hero.png'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/hooks/use-theme'
import './portfolio.css'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="portfolio-page">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Your Name, home">
          <span className="brand-mark">yn</span>
          <span className="brand-name">Your Name<span>.</span></span>
        </a>

        <div className="header-tools">
          <span className="header-caption">Independent developer <span>·</span> 2026</span>
          <Button
            variant="outline"
            size="icon"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </Button>
        </div>
      </header>

      <main id="home" className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-icon"><Sparkles aria-hidden="true" /></span>
            <span>Full-stack developer</span>
            <span className="eyebrow-rule" />
          </div>

          <h1>
            I build digital
            <br />
            products with
            <br />
            <span className="headline-accent">purpose<span className="headline-period">.</span></span>
          </h1>

          <p className="hero-description">
            Thoughtful interfaces, dependable systems, and all the details in between —
            crafted from first idea to final deploy.
          </p>

          <div className="hero-actions">
            <a className="primary-link" href="mailto:hello@example.com?subject=Let%27s%20work%20together">
              Let’s work together <ArrowUpRight aria-hidden="true" />
            </a>
            <span className="hero-note">A little curiosity goes a long way.</span>
          </div>

          <div className="hero-footer">
            <span className="footer-line" />
            <span>DESIGN <b>×</b> ENGINEERING <b>×</b> CARE</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract layered violet illustration">
          <div className="art-halo" />
          <div className="art-orbit art-orbit-one" />
          <div className="art-orbit art-orbit-two" />
          <img className="art-image" src={heroImage} alt="" />

          <div className="code-card" aria-hidden="true">
            <div className="code-card-header">
              <span className="window-dots"><i /><i /><i /></span>
              <span>the-stack.ts</span>
            </div>
            <div className="code-lines">
              <span><i>01</i><b>interface</b> <strong>GoodWork</strong> {'{'}</span>
              <span><i>02</i>&nbsp;&nbsp;design: <em>“considered”</em>,</span>
              <span><i>03</i>&nbsp;&nbsp;systems: <em>“solid”</em>,</span>
              <span><i>04</i>&nbsp;&nbsp;details: <em>“human”</em></span>
              <span><i>05</i>{'}'}</span>
            </div>
          </div>

          <div className="art-stamp" aria-hidden="true">
            <span>BUILT WITH</span>
            <strong>INTENTION</strong>
            <span className="stamp-star">✳</span>
          </div>

          <span className="art-index" aria-hidden="true">01 — 01</span>
        </div>
      </main>

      <footer className="page-footer">
        <span>MADE FOR THE WEB, WITH A HUMAN TOUCH</span>
        <span>SCROLL LESS. MAKE MORE.</span>
      </footer>
    </div>
  )
}

export default App
