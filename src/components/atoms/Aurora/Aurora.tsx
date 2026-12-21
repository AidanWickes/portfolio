'use client'

import { useEffect, useRef } from 'react'

// A rainbow of the brand colours (ultra, bloom, ember, volt, tide) seen through soft blobs that drift near the top-right corner
const shader = `
precision mediump float;
uniform vec2 size; // canvas in CSS pixels
uniform float time; // seconds

const float MAX_LUMINANCE = 0.15;
const vec3 ULTRA = vec3(0.478, 0.361, 1.0);
const vec3 BLOOM = vec3(1.0, 0.478, 0.839);
const vec3 EMBER = vec3(1.0, 0.353, 0.212);
const vec3 VOLT = vec3(0.776, 1.0, 0.239);
const vec3 TIDE = vec3(0.231, 0.89, 1.0);

// x walks ultra, bloom, ember, volt, tide and back to ultra
vec3 rainbow(float x) {
    x = fract(x) * 5.0;
    vec3 from = x < 1.0 ? ULTRA : x < 2.0 ? BLOOM : x < 3.0 ? EMBER : x < 4.0 ? VOLT : TIDE;
    vec3 to = x < 1.0 ? BLOOM : x < 2.0 ? EMBER : x < 3.0 ? VOLT : x < 4.0 ? TIDE : ULTRA;
    return mix(from, to, smoothstep(0.0, 1.0, fract(x)));
}

// How much of one blob covers this pixel. Centre and radius are in pixels at 1440 wide
float blob(vec2 at, vec2 centre, float radius) {
    vec2 d = at - centre;
    return exp(-dot(d, d) / (radius * radius));
}

void main() {
    vec2 px = gl_FragCoord.xy * 4.0; // the canvas draws at a quarter of the CSS size
    // From the column's top-right corner (the canvas runs 240px past it); phones get bigger blobs
    vec2 at = vec2(size.x - 240.0 - px.x, size.y - px.y) / clamp(size.x / 1680.0, 0.62, 1.0);
    float t = time;
    // The blobs drift and set where the glow shows
    float glow = min(1.0,
        blob(at, vec2(280.0 + 80.0 * sin(0.11 * t), 280.0 + 70.0 * cos(0.13 * t)), 250.0)
      + blob(at, vec2(100.0 + 60.0 * sin(0.17 * t + 1.0), 480.0 + 80.0 * sin(0.09 * t + 2.0)), 210.0)
      + blob(at, vec2(470.0 + 100.0 * cos(0.07 * t + 3.0), 520.0 + 60.0 * sin(0.15 * t)), 210.0)
      + blob(at, vec2(90.0 + 50.0 * cos(0.19 * t + 4.0), 130.0 + 50.0 * sin(0.12 * t + 1.0)), 180.0));
    // One rainbow flows through them: diagonal bands that bend and slide over time
    float hue = 0.03 * t + (at.x + at.y) / 1600.0
        + 0.12 * sin(at.y / 300.0 + 0.2 * t)
        + 0.08 * sin(at.x / 420.0 - 0.15 * t);
    // Volt and tide are far brighter than ultra: dim every hue to the same luminance, so
    // text over the glow keeps AA contrast whichever colour drifts behind it
    vec3 colour = rainbow(hue);
    float luminance = dot(colour * colour, vec3(0.2126, 0.7152, 0.0722));
    colour *= min(1.0, sqrt(MAX_LUMINANCE / luminance));
    gl_FragColor = vec4(colour * glow, glow);
}
`

/**
 * The animated rainbow behind the top of every page. A WebGL shader; one still
 * frame with reduced motion, and it stops drawing once scrolled out of view.
 * Dimmer below xl, where text sits on it and needs AA contrast.
 */
export const Aurora = () => {
    const ref = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = ref.current!
        const gl = canvas.getContext('webgl', { antialias: false })
        // ponytail: no WebGL, no glow; the page still reads fine on ink
        if (!gl) return

        const program = gl.createProgram()
        const compile = (type: number, source: string) => {
            const s = gl.createShader(type)!
            gl.shaderSource(s, source)
            gl.compileShader(s)
            gl.attachShader(program, s)
        }
        compile(
            gl.VERTEX_SHADER,
            'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'
        )
        compile(gl.FRAGMENT_SHADER, shader)
        gl.linkProgram(program)
        gl.useProgram(program)
        // One triangle that covers the canvas
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 3, -1, -1, 3]),
            gl.STATIC_DRAW
        )
        gl.enableVertexAttribArray(0)
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
        const size = gl.getUniformLocation(program, 'size')
        const time = gl.getUniformLocation(program, 'time')

        const still = matchMedia('(prefers-reduced-motion: reduce)')
        let frame = 0
        let onScreen = true
        const draw = (now: number) => {
            const { clientWidth: w, clientHeight: h } = canvas
            // Soft shapes: a quarter of the pixels looks the same and costs far less
            canvas.width = Math.ceil(w / 4)
            canvas.height = Math.ceil(h / 4)
            gl.viewport(0, 0, canvas.width, canvas.height)
            gl.uniform2f(size, w, h)
            gl.uniform1f(time, still.matches ? 20 : now / 1000)
            gl.drawArrays(gl.TRIANGLES, 0, 3)
            frame = onScreen && !still.matches ? requestAnimationFrame(draw) : 0
        }
        const restart = () => {
            cancelAnimationFrame(frame)
            draw(performance.now())
        }
        const observer = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting
            restart()
        })
        observer.observe(canvas)
        still.addEventListener('change', restart)
        addEventListener('resize', restart)

        return () => {
            cancelAnimationFrame(frame)
            observer.disconnect()
            still.removeEventListener('change', restart)
            removeEventListener('resize', restart)
        }
    }, [])

    return (
        <canvas
            ref={ref}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 -z-10 h-[720px] w-[calc(100%+240px)] opacity-40 md:opacity-25 lg:h-[1000px] xl:opacity-70"
        />
    )
}
