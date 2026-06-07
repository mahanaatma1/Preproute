interface LogoProps {
  className?: string
  /** Height of the logo in pixels (width auto-scales). */
  height?: number
}

/**
 * PrepRoute wordmark — borderless lockup served from /public/logo-mark.svg.
 * (For the framed 240×160 sidebar box, use /logo.svg directly.)
 */
export function Logo({ className = '', height = 32 }: LogoProps) {
  return (
    <img
      src="/logo-mark.svg"
      alt="PrepRoute"
      height={height}
      style={{ height }}
      className={`w-auto select-none ${className}`}
    />
  )
}
