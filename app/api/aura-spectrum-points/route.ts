import { NextResponse } from 'next/server'
import { AURA_SPECTRUM_CYCLONE_POINTS } from '../../lib/auraSpectrumCycloneData'

export const revalidate = 300

export function GET() {
  const points = AURA_SPECTRUM_CYCLONE_POINTS
  return NextResponse.json(
    { count: points.length, points },
    {
      headers: {
        'Cache-Control': 'public, max-age=300, s-maxage=300, stale-while-revalidate=86400',
      },
    },
  )
}
