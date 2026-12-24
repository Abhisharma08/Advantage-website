import React from 'react'

/**
 * Client logos moving slowly in an endless row. The list is rendered twice; the track slides by
 * exactly one copy, so the loop has no seam. It pauses while hovered or focused; with reduced
 * motion it is a still, wrapped wall. Pure CSS: no client JavaScript.
 */
export function LogoMarquee({
  label,
  count,
  children,
}: {
  label: string
  count: number
  children: React.ReactNode
}) {
  // About 3 seconds per logo keeps the speed similar whatever the number of logos.
  const duration = `${Math.max(20, count * 3)}s`
  return (
    <div
      className="marquee border-t border-rule pt-10"
      style={{ '--marquee-duration': duration } as React.CSSProperties}
    >
      <div className="marquee-track">
        <ul className="marquee-list" aria-label={label}>
          {children}
        </ul>
        <ul className="marquee-list marquee-dup" aria-hidden="true">
          {children}
        </ul>
      </div>
    </div>
  )
}
