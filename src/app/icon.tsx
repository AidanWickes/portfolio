import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// The favicon: the Avatar's initials on the aurora gradient
export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

const bold = await readFile(
    join(process.cwd(), 'assets', 'bricolage-grotesque-bold.ttf')
)

export default function Icon() {
    return new ImageResponse(
        <div
            style={{
                width: '100%',
                height: '100%',
                borderRadius: 999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundImage:
                    'linear-gradient(135deg, #7a5cff, #ff7ad6 40%, #ff5a36 72%, #c6ff3d)',
                color: '#0b0816',
                fontFamily: 'Bricolage',
                fontSize: 28,
                letterSpacing: -1,
            }}
        >
            AW
        </div>,
        { ...size, fonts: [{ name: 'Bricolage', data: bold, weight: 700 }] }
    )
}
