import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Theme } from '@/components/theme-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import GradientWaves from './GradientWaves.jsx'
import VariableProximity from './VariableProximity.jsx'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
]

export function SiteFooter({ theme }: { theme: Theme }) {
  const messageRef = useRef<HTMLDivElement>(null)
  const lightMode = theme === 'light'

  return (
    <footer id="footer" className="page-footer">
      <div className="page-footer-background" aria-hidden="true">
        <GradientWaves
          horizonColor={lightMode ? '#C4B5FD' : '#312E81'}
          waveColor={lightMode ? '#8B5CF6' : '#7C3AED'}
          crestColor={lightMode ? '#6D28D9' : '#C4B5FD'}
          backgroundColor={lightMode ? '#F5F0FF' : 'transparent'}
          lightMode={lightMode}
          speed={0.18}
          amplitude={1.8}
          waveScale={0.48}
          opacity={lightMode ? 0.76 : 0.48}
          grain={0.08}
          quality="low"
          mouseInteraction
          swellOnClick
          dpr={1.5}
        />
      </div>

      <div className="page-footer-message" ref={messageRef}>
        <VariableProximity
          label="ChinGiz TECH WAITING TO YOU"
          className="page-footer-title"
          fromFontVariationSettings="'wght' 450, 'opsz' 12"
          toFontVariationSettings="'wght' 900, 'opsz' 72"
          containerRef={messageRef}
          radius={180}
          falloff="gaussian"
          smoothing={0.16}
          fromColor="var(--foreground)"
          toColor="var(--portfolio-accent)"
          scale={1.025}
          lift={0.06}
          fontSize="clamp(2rem, 8vw, 6rem)"
        />
      </div>

      <section className="page-footer-contact" aria-labelledby="page-footer-contact-title">
        <Card className="page-footer-contact-card">
          <CardHeader className="page-footer-contact-header">
            <div className="page-footer-contact-copy">
              <p className="page-footer-contact-eyebrow">LET'S CONNECT</p>
              <CardTitle id="page-footer-contact-title" className="page-footer-contact-title">
                Have a project in mind?
              </CardTitle>
              <CardDescription className="page-footer-contact-description">
                I’m open to exciting ideas and collaborations. Tell me what you’re building.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="page-footer-contact-details">
            <span className="page-footer-contact-label">EMAIL</span>
            <span className="page-footer-contact-email">hello@example.com</span>
          </CardContent>
          <CardFooter className="page-footer-contact-footer">
            <Button
              render={<a href="mailto:hello@example.com" aria-label="Email ChinGiz" />}
              size="lg"
              className="page-footer-contact-button"
            >
              CONTACT ME
              <ArrowUpRight aria-hidden="true" />
            </Button>
          </CardFooter>
        </Card>
      </section>

      <div className="page-footer-bottom">
        <nav className="page-footer-nav" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href} className="page-footer-link">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
