import LiquidEther from './LiquidEther.jsx'
import type { Theme } from '@/components/theme-context'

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
    </main>
  )
}