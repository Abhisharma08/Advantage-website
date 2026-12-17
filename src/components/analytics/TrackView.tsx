'use client'

import { useEffect } from 'react'

import { track } from './track'

/** Fires a single view event when mounted (e.g. view_case_study). */
export function TrackView({ event, params }: { event: string; params: Record<string, string | undefined> }) {
  useEffect(() => {
    track(event, params)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return null
}
