declare module '*.jsx' {
  import type { ComponentType, CSSProperties, ReactNode } from 'react'

  type ReactBitsLogo = {
    src?: string
    srcSet?: string
    sizes?: string
    width?: number | string
    height?: number | string
    alt?: string
    title?: string
    href?: string
    node?: ReactNode
    ariaLabel?: string
    hoverColor?: string
  }

  interface ReactBitsProps {
    colors?: string | string[]
    lightMode?: boolean
    intensity?: number
    autoSpeed?: number
    autoIntensity?: number
    resolution?: number
    text?: string
    color?: string
    fontSize?: string | number
    fontWeight?: number
    letterSpacing?: string | number
    lineHeight?: number
    speed?: number
    pointerInfluence?: number
    ripple?: boolean
    clickRipple?: boolean
    intro?: boolean
    animateBy?: 'words' | 'characters'
    direction?: 'top' | 'bottom' | 'left' | 'right' | 'up' | 'down'
    logos?: ReactBitsLogo[]
    logoHeight?: number
    gap?: number
    pauseOnHover?: boolean
    hoverSpeed?: number
    fadeOut?: boolean
    fadeOutWidth?: number
    scaleOnHover?: boolean
    layout?: 'line' | 'wave' | 'arc' | 'orbit'
    bend?: number
    focus?: number
    magnify?: number
    tiltX?: number
    tiltY?: number
    step?: boolean
    muted?: number
    labels?: 'none' | 'inline' | 'below' | 'hover'
    draggable?: boolean
    scrollBoost?: number
    ariaLabel?: string
    delay?: number
    threshold?: number
    rootMargin?: string
    stepDuration?: number
    blur?: number
    distance?: number
    effect?: 'blur' | 'zoom' | 'tilt' | 'focus' | 'drift'
    staggerFrom?: 'start' | 'last' | 'center' | 'first' | 'random' | number
    trigger?: 'view' | 'load' | 'hover' | 'click'
    loop?: boolean
    loopDelay?: number
    focusOnHover?: boolean
    fromColor?: string
    className?: string
    style?: CSSProperties
  }

  const ReactBitsComponent: ComponentType<ReactBitsProps>
  export default ReactBitsComponent
}