import { useState } from 'react'
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler'
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'
import type { Theme } from '@/components/theme-context'
import WarpText from './WarpText.jsx'

type Language = 'English' | 'Русский'

type SiteHeaderProps = {
  theme: Theme
  onToggleTheme: () => void
}

const languages: Language[] = ['English', 'Русский']

export function SiteHeader({ theme, onToggleTheme }: SiteHeaderProps) {
  const [language, setLanguage] = useState<Language>('English')

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="ChinGiz, home">
        <img className="brand-logo" src="/logo.png" alt="" />
        <WarpText
          className="brand-name"
          text="ChinGiz"
          color="var(--foreground)"
          fontSize="clamp(1.35rem, 4vw, 2.5rem)"
          fontWeight={800}
          letterSpacing="-0.06em"
          lineHeight={0.9}
          speed={0.45}
          pointerInfluence={0.22}
          ripple={false}
          clickRipple={false}
          intro={false}
        />
      </a>

      <div className="header-tools">
        <Combobox
          value={language}
          onValueChange={(value) => {
            if (typeof value === 'string' && languages.includes(value as Language)) {
              setLanguage(value as Language)
            }
          }}
        >
          <ComboboxInput
            aria-label="Select language"
            className="language-selector"
            data-language={language}
            showTrigger
          />
          <ComboboxContent align="end" className="language-selector-content">
            <ComboboxList>
              {languages.map((option) => (
                <ComboboxItem key={option} value={option}>
                  <span className="language-option">
                    <span
                      className={`language-flag ${option === 'English' ? 'language-flag--english' : 'language-flag--russian'}`}
                      aria-hidden="true"
                    />
                    <span>{option}</span>
                  </span>
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <AnimatedThemeToggler
          className="theme-toggle"
          variant="circle"
          theme={theme}
          onThemeChange={(nextTheme) => {
            if (nextTheme !== theme) onToggleTheme()
          }}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        />
      </div>
    </header>
  )
}