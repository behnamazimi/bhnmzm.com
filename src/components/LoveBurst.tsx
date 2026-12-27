import type {CSSProperties} from "react"
import {Heart} from "./illustrations"

// dx/dy: where each heart drifts to, in px. Spread by hand so they weave past each other.
const HEARTS = [
    {dx: -6, dy: -190, size: 30, tint: "fill-pink", delay: 0, duration: 3.4},
    {dx: -58, dy: -150, size: 20, tint: "fill-lavender", delay: .12, duration: 3},
    {dx: 14, dy: -140, size: 18, tint: "fill-peach", delay: .22, duration: 2.8},
    {dx: -34, dy: -230, size: 16, tint: "fill-yellow", delay: .4, duration: 3.6},
    {dx: 8, dy: -245, size: 22, tint: "fill-lavender", delay: .6, duration: 3.8},
    {dx: -76, dy: -205, size: 15, tint: "fill-pink", delay: .78, duration: 3.3},
    {dx: 18, dy: -200, size: 14, tint: "fill-pink", delay: .95, duration: 3.2},
    {dx: -22, dy: -270, size: 19, tint: "fill-peach", delay: 1.15, duration: 4},
]

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315]

/** Plays once on mount. Everything rests at opacity 0, so nothing shows with reduced motion. */
export function LoveBurst() {
    return (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 text-ink">
            <span className="absolute -inset-1 -z-10 animate-ripple bg-peach opacity-0"/>
            <span className="absolute -inset-1 -z-10 animate-ripple bg-lavender opacity-0 [animation-delay:.18s]"/>
            <svg className="absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 -rotate-12 overflow-visible" viewBox="-40 -40 80 80">
                {RAYS.map((angle, i) => (
                    <path key={angle} d={i % 2 ? "M19 0q5-1.5 10 0" : "M20 0q8 2 16 0"} transform={`rotate(${angle})`} pathLength="1" fill="none" strokeWidth="2.5" strokeLinecap="round"
                          className="animate-ray stroke-accent opacity-0 [stroke-dasharray:1_1]"/>
                ))}
            </svg>
            {HEARTS.map(({dx, dy, size, tint, delay, duration}, i) => (
                <span key={i} className="absolute left-1/2 top-1/2 animate-drift opacity-0"
                      style={{"--dx": `${dx}px`, "--dy": `${dy}px`, margin: -size / 2, animationDelay: `${delay}s`, animationDuration: `${duration}s`} as CSSProperties}>
                    <Heart tint={tint} size={size} className={`animate-sway ${i % 2 ? "[animation-direction:alternate-reverse]" : ""}`}/>
                </span>
            ))}
        </span>
    )
}
