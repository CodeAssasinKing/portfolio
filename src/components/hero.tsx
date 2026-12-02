import LiquidEther from './LiquidEther.jsx'
import type { Theme } from '@/components/theme-context'
import { HyperText } from '@/components/ui/hyper-text'

type HeroProps = {
  theme: Theme
}

export function Hero({ theme }: HeroProps) {
  return (
    <main id="home" className="hero-section" aria-label="Hero">
      <div className="hero-liquid-layer" aria-hidden="true">
        <LiquidEther
          className="hero-liquid-canvas"
          colors={theme === 'dark' ? ['#6124ff', '#b44dff', '#42c9ff'] : ['#8b5cf6', '#f472b6', '#38bdf8']}
          lightMode={theme === 'light'}
          intensity={0.75}
          autoSpeed={0.35}
          autoIntensity={1.8}
          resolution={0.45}
        />
      </div>

      <div className="hero-content">
        <div className="hero-copy">
          <p className="hero-intro">
            <span className="hero-intro-mark" aria-hidden="true" />
            BUILDING FOR THE WEB
          </p>
          <HyperText
            as="h1"
            className="hero-name"
            duration={1100}
            delay={250}
            animateOnHover={false}
          >
            ChinGiz
          </HyperText>
          <p className="hero-role">Full-Stack Developer</p>
          <p className="hero-description">
            I build polished web experiences and the systems behind them — from
            thoughtful interfaces to reliable backend services.
          </p>
        </div>

        <figure className="hero-portrait">
          <img src="/avatar.avif" alt="ChinGiz" fetchPriority="high" />
        </figure>
      </div>
    </main>
  )
}