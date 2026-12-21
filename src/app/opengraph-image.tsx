import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// The share image for every page: built once at build time
export const alt = 'Aidan Wickes: I design and build for the web.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Static TTFs: the image renderer can't read next/font's variable fonts
const [bold, mono] = await Promise.all(
    ['bricolage-grotesque-bold.ttf', 'geist-mono-regular.ttf'].map((file) =>
        readFile(join(process.cwd(), 'assets', file))
    )
)

// The renderer has no oklch or blur: hex colours and soft radial gradients instead
const aurora =
    'linear-gradient(135deg, #7a5cff, #ff7ad6 40%, #ff5a36 72%, #c6ff3d)'

export default function Image() {
    return new ImageResponse(
        <div
            style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                padding: 72,
                color: '#fff7ec',
                fontFamily: 'Bricolage',
                backgroundColor: '#0b0816',
                backgroundImage: [
                    'radial-gradient(circle at 88% 18%, rgba(255, 122, 214, 0.42), transparent 34%)',
                    'radial-gradient(circle at 104% 62%, rgba(59, 227, 255, 0.34), transparent 32%)',
                    'radial-gradient(circle at 70% 88%, rgba(122, 92, 255, 0.42), transparent 36%)',
                ].join(', '),
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div
                    style={{
                        width: 72,
                        height: 72,
                        borderRadius: 999,
                        backgroundImage: aurora,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#0b0816',
                        fontSize: 28,
                    }}
                >
                    AW
                </div>
                <div style={{ fontSize: 36 }}>Aidan Wickes</div>
            </div>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    fontSize: 112,
                    lineHeight: 1,
                    letterSpacing: -4,
                }}
            >
                <div>I design and build</div>
                <div
                    style={{
                        backgroundImage:
                            'linear-gradient(90deg, #c6ff3d, #3be3ff 40%, #7a5cff 70%, #ff7ad6)',
                        backgroundClip: 'text',
                        color: 'transparent',
                        paddingBottom: 12,
                    }}
                >
                    for the web.
                </div>
            </div>
            <div
                style={{
                    fontFamily: 'Geist Mono',
                    fontSize: 24,
                    letterSpacing: 2,
                    color: '#d8ceea',
                    textTransform: 'uppercase',
                }}
            >
                Designer & frontend developer · Torquay, Devon
            </div>
        </div>,
        {
            ...size,
            fonts: [
                { name: 'Bricolage', data: bold, weight: 700 },
                { name: 'Geist Mono', data: mono, weight: 400 },
            ],
        }
    )
}
