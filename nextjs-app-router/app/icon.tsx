import { ImageResponse } from 'next/og'

/** The tab icon and the logo in the JSON-LD, drawn at build time: no PNG to keep in the repo. */
export const size = { width: 512, height: 512 }
export const contentType = 'image/png'

export default function Icon(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0f172a',
          color: '#f5b942',
          fontSize: 320,
          fontWeight: 700,
          borderRadius: 96,
        }}
      >
        N
      </div>
    ),
    size,
  )
}
