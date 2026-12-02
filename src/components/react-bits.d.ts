declare module '*.jsx' {
  import type { ComponentType, CSSProperties } from 'react'

  interface LiquidEtherProps {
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
    className?: string
    style?: CSSProperties
  }

  const LiquidEther: ComponentType<LiquidEtherProps>
  export default LiquidEther
}